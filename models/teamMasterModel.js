const db = require("../config/db");

// Create a new team 
const createTeam = (data, callback) => {
    const {
        contact_id,
        dm_id,
        group_id,
        client_id,
        tm_added_on,
        tm_added_by,
        remarks,
        tm_status,
    } = data;

    const query = `
        INSERT INTO team_master (
            contact_id, dm_id, group_id, client_id,
            tm_added_on, tm_added_by, remarks, tm_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        query,
        [
            contact_id,
            dm_id,
            group_id,
            client_id,
            tm_added_on || new Date(),
            tm_added_by,
            remarks,
            typeof tm_status === "undefined" ? 1 : tm_status,
        ],
        callback
    );
};

// Get all team s (with optional filters)
const getAllTeams = (filters, callback) => {
    let query = `
        SELECT
            tm.*,

            c.contact_id, 
            c.contact_name, 
            c.contact_mobile, 
            c.contact_status, 
            c.client_id AS contact_client_id,

            d.dm_id, 
            d.designation_name, 
            d.dm_status,

            g.group_id, 
            g.group_name, 
            g.group_status, 
            g.parent_group_id, 
            g.client_id AS group_client_id,

            cl.client_id AS client_id,
            cl.client_name, 
            cl.client_email, 
            cl.client_domain, 
            cl.joined_on

        FROM team_master tm
        LEFT JOIN contact_master c ON tm.contact_id = c.contact_id
        LEFT JOIN designation_master d ON tm.dm_id = d.dm_id
        LEFT JOIN group_master g ON tm.group_id = g.group_id
        LEFT JOIN clients cl ON tm.client_id = cl.client_id
        WHERE 1=1
    `;


    const params = [];

    if (filters.tm_id) {
        query += ` AND tm.tm_id = ?`;
        params.push(filters.tm_id);
    }
    if (filters.client_id) {
        query += ` AND tm.client_id = ?`;
        params.push(filters.client_id);
    }
    if (filters.dm_id) {
        query += ` AND tm.dm_id = ?`;
        params.push(filters.dm_id);
    }
    if (filters.contact_id) {
        query += ` AND tm.contact_id = ?`;
        params.push(filters.contact_id);
    }
    if (filters.group_id) {
        query += ` AND tm.group_id = ?`;
        params.push(filters.group_id);
    }
    if (filters.tm_status) {
        query += ` AND tm.tm_status = ?`;
        params.push(filters.tm_status);
    }
    if (filters.from && filters.to) {
        const From = new Date(filters.from);
        const To = new Date(filters.to);
        
        From.setHours(0, 0, 0, 0);
        To.setHours(23, 59, 59, 999);

        query += ` AND tm.tm_added_on BETWEEN ? AND ?`;
        params.push(From, To);
    }

    db.query(query, params, (err, results) => {
        if (err) return callback(err);

        const formatted = results.map((row) => ({
            team_id: row.tm_id,
            remarks: row.remarks,
            status: row.tm_status,
            added_on: row.tm_added_on,
            added_by: row.tm_added_by,
            contact_id: row.contact_id,
            dm_id: row.dm_id,
            group_id: row.group_id,
            client_id: row.client_id,
            contact: row.contact_id
                ? {
                      contact_id: row.contact_id,
                      name: row.contact_name,
                      contact_status: row.contact_status,
                      phone: row.contact_phone,
                      client_id: row.client_id,
                  }
                : null,

            designation: row.designation_name
                ? {
                      dm_id: row.dm_id,
                      designation_name: row.designation_name,
                      dm_status: row.dm_status,
                  }
                : null,

            group: row.group_name
                ? {
                      group_id: row.group_id,
                      group_name: row.group_name,
                      group_status: row.group_status,
                      parent_group_id: row.parent_group_id,
                      client_id: row.client_id,
                  }
                : null,

            client: row.client_name
                ? {
                      client_id: row.client_id,
                      name: row.client_name,
                      email: row.client_email,
                      domain: row.client_domain,
                      joined_on: row.joined_on,
                  }
                : null,
        }));

        callback(null, formatted);
    });
};

// Update team 
const updateTeam = (tm_id, data, callback) => {
    const fields = [];
    const values = [];

    Object.keys(data).forEach((key) => {
        fields.push(`${key} = ?`);
        values.push(data[key]);
    });

    if (fields.length === 0) {
        return callback({ message: "No fields to update" }, null);
    }

    const query = `UPDATE team_master SET ${fields.join(", ")} WHERE tm_id = ?`;
    values.push(tm_id);

    db.query(query, values, callback);
};

// Delete team  (only if status = 1)
const deleteTeam = (tm_id, callback) => {
    const checkStatus = `SELECT tm_status FROM team_master WHERE tm_id = ?`;
    db.query(checkStatus, [tm_id], (err, results) => {
        if (err) return callback(err);
        if (!results.length) return callback({ message: "Not found" });
        if (results[0].tm_status !== 1) {
            return callback({
                message: "Cannot delete. Status is not active.",
            });
        }

        db.query(`DELETE FROM team_master WHERE tm_id = 1`, [tm_id], callback);
    });
};

module.exports = {
    createTeam,
    getAllTeams,
    getTeamById,
    updateTeam,
    deleteTeam,
};
