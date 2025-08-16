const db = require("../config/db");

// Create Client
const createClient = (data, callback) => {
    const { refer_id, level_id, client_name, client_email, client_domain, state_id, district_id, taluk_id, gp_id, ward_name, joined_on, client_status} = data;
    const sql = `
        INSERT INTO clients 
        (refer_id, level_id, client_name, client_email, client_domain, state_id, district_id, taluk_id, gp_id, ward_name, joined_on, client_status) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(
        sql,
        [
            refer_id,
            level_id,
            client_name,
            client_email,
            client_domain,
            state_id,
            district_id,
            taluk_id,
            gp_id,
            ward_name,
            joined_on || new Date(),
            typeof client_status === "undefined" ? 1 : client_status,
        ],
        callback
    );
};

// Get All Clients (optional filters)
const getAllClients = (filters, callback) => {
    let sql = `
        SELECT 
            c.client_id,
            c.client_name,
            c.client_email,
            c.client_domain,
            c.joined_on,
            c.client_status,
            
            -- Level
            l.level_id,
            l.level_name,
            l.level_status,
            
            -- State
            s.state_id AS state_id,
            s.state_name,
            s.state_status,
            s.state_added_on,
            s.state_added_by,

            -- District
            d.district_id,
            d.district_name,
            d.district_status,
            d.district_added_on,
            d.district_added_by,
            d.state_id AS district_state_id,
            
            -- Taluk
            t.taluk_id,
            t.taluk_name,
            t.taluk_status,
            t.taluk_added_on,
            t.taluk_added_by,
            t.district_id AS taluk_district_id,
            
            -- GP
            g.gp_id,
            g.gp_name,
            g.gp_status,
            g.gp_added_on,
            g.gp_added_by,
            g.taluk_id AS gp_taluk_id,
            
            -- Ward
            w.ward_id,
            w.ward_name,
            w.ward_status,
            w.ward_added_on,
            w.ward_added_by,
            w.gp_id AS ward_gp_id
        FROM clients AS c
        LEFT JOIN levels AS l ON c.level_id = l.level_id
        LEFT JOIN state_master AS s ON c.state_id = s.state_id
        LEFT JOIN district_master AS d ON c.district_id = d.district_id
        LEFT JOIN taluk_master AS t ON c.taluk_id = t.taluk_id
        LEFT JOIN gp_master AS g ON c.gp_id = g.gp_id
        LEFT JOIN ward_master AS w ON c.ward_name = w.ward_name
        WHERE 1=1
    `;

    const params = [];

    if (filters.client_id !== undefined) {
        sql += " AND c.client_id = ?";
        params.push(filters.client_id);
    }
    if (filters.client_status !== undefined) {
        sql += " AND c.client_status = ?";
        params.push(filters.client_status);
    }
    if (filters.from && filters.to) {
        const fromDate = new Date(filters.from);
        const toDate = new Date(filters.to);

        fromDate.setHours(0, 0, 0, 0);
        toDate.setHours(23, 59, 59, 999);

        sql += ` AND c.joined_on BETWEEN ? AND ?`;
        params.push(fromDate, toDate);
    }

    db.query(sql, params, (err, rows) => {
        if (err) return callback(err);

        const formatted = rows.map((row) => ({
            client_id: row.client_id,
            client_name: row.client_name,
            client_email: row.client_email,
            client_domain: row.client_domain,
            joined_on: row.joined_on,
            client_status: row.client_status,

            level: row.level_id
                ? {
                    level_id: row.level_id,
                    level_name: row.level_name,
                    level_status: row.level_status,
                    level_added_on: row.level_added_on,
                    level_added_by: row.level_added_by,
                }
                : null,

            state: row.state_id
                ? {
                    state_id: row.state_id,
                    state_name: row.state_name,
                    state_status: row.state_status,
                    state_added_on: row.state_added_on,
                    state_added_by: row.state_added_by,
                }
                : null,

            district: row.district_id
                ? {
                    district_id: row.district_id,
                    district_name: row.district_name,
                    district_status: row.district_status,
                    district_added_on: row.district_added_on,
                    district_added_by: row.district_added_by,
                    state_id: row.district_state_id,
                }
                : null,

            taluk: row.taluk_id
                ? {
                    taluk_id: row.taluk_id,
                    taluk_name: row.taluk_name,
                    taluk_status: row.taluk_status,
                    taluk_added_on: row.taluk_added_on,
                    taluk_added_by: row.taluk_added_by,
                    district_id: row.taluk_district_id,
                }
                : null,

            gp: row.gp_id
                ? {
                    gp_id: row.gp_id,
                    gp_name: row.gp_name,
                    gp_status: row.gp_status,
                    gp_added_on: row.gp_added_on,
                    gp_added_by: row.gp_added_by,
                    taluk_id: row.gp_taluk_id,
                }
                : null,

            ward: row.ward_id
                ? {
                    ward_id: row.ward_id,
                    ward_name: row.ward_name,
                    ward_status: row.ward_status,
                    ward_added_on: row.ward_added_on,
                    ward_added_by: row.ward_added_by,
                    gp_id: row.ward_gp_id,
                }
                : null,
        }));

        callback(null, formatted);
    });
};


// Update Client
const updateClient = (id, data, callback) => {
    const fields = [];
    const values = [];

    Object.entries(data).forEach(([key, value]) => {
        fields.push(`${key} = ?`);
        values.push(value);
    });


    if (fields.length === 0) {
        return callback(new Error("No fields provided for update"));
    }

    const sql = `
        UPDATE clients 
        SET ${fields.join(", ")} 
        WHERE client_id = ?
    `;

    values.push(id);
    db.query(sql, values, callback);
};

// Delete Client (only if active)
const deleteClient = (id, callback) => {
    db.query(
        "SELECT client_status FROM clients WHERE client_id = ?",
        [id],
        (err, results) => {
            if (err) return callback(err);
            if (!results.length)
                return callback({ message: "Client not found" });
            if (results[0].client_status !== 1)
                return callback({
                    message: "Client is not active, cannot delete",
                });

            db.query("DELETE FROM clients WHERE client_id = ?", [id], callback);
        }
    );
};

module.exports = {
    createClient,
    getAllClients,
    getClientById,
    updateClient,
    deleteClient,
};
