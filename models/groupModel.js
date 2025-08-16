const db = require("../config/db");

// Create Group
const createGroup = (data, callback) => {
    const query = `
        INSERT INTO group_master (
            group_name, parent_group_id, group_start_date, group_end_date, remarks,
            group_status, client_id, started_by, ended_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [
        data.group_name,
        data.parent_group_id,
        data.group_start_date,
        data.group_end_date,
        data.remarks,
        data.group_status,
        data.client_id,
        data.started_by,
        data.ended_by,
    ];
    db.query(query, values, callback);
};

// Get All Groups (with optional filters)
const getGroups = (filters, callback) => {
    let query = `
        SELECT 
            g.group_id,
            g.group_name,
            g.parent_group_id,
            g.group_start_date,
            g.group_end_date,
            g.remarks,
            g.group_status,
            g.client_id,
            g.started_by,
            g.ended_by,

            -- Parent group fields
            pg.group_id AS parent_group_id,
            pg.group_name AS parent_group_name,
            pg.group_status AS parent_group_status,
            pg.group_start_date AS parent_group_start_date,
            pg.group_end_date AS parent_group_end_date,

            -- Client fields
            c.client_id AS client_id,
            c.client_name,
            c.client_email,
            c.client_domain,
            c.client_status
        FROM group_master g
        LEFT JOIN group_master pg ON g.parent_group_id = pg.group_id
        LEFT JOIN clients c ON g.client_id = c.client_id
        WHERE 1=1
    `;

    const params = [];

    if (filters.group_id) {
        query += " AND g.group_id = ?";
        params.push(filters.group_id);
    }
    if (filters.client_id) {
        query += " AND g.client_id = ?";
        params.push(filters.client_id);
    }
    
    if (filters.group_name) {
        query += " AND g.group_name LIKE ?";
        params.push(`%${filters.group_name}%`);
    }

    if (filters.group_status !== undefined) {
        query += " AND g.group_status = ?";
        params.push(filters.group_status);
    }
    if (filters.from && filters.to) {
        const dateFrom = new Date(filters.from);
        const dateTo = new Date(filters.to);

        dateFrom.setHours(0, 0, 0, 0);
        dateTo.setHours(23, 59, 59, 999);

        query += " AND g.group_start_date BETWEEN ? AND ?";
        params.push(dateFrom, dateTo);
    }

    db.query(query, params, (err, rows) => {
        if (err) return callback(err);

        const formatted = rows.map((row) => ({
            group_id: row.group_id,
            group_name: row.group_name,
            group_start_date: row.group_start_date,
            group_end_date: row.group_end_date,
            remarks: row.remarks,
            group_status: row.group_status,
            started_by: row.started_by,
            ended_by: row.ended_by,
            parent_group: row.parent_group_id
                ? {
                      group_id: row.parent_group_id,
                      group_name: row.parent_group_name,
                      group_status: row.parent_group_status,
                      group_start_date: row.parent_group_start_date,
                      group_end_date: row.parent_group_end_date,
                  }
                : null,
            client: row.client_id
                ? {
                      client_id: row.client_id,
                      client_name: row.client_name,
                      client_email: row.client_email,
                      client_domain: row.client_domain,
                      client_status: row.client_status,
                  }
                : null,
        }));

        callback(null, formatted);
    });
};


// Update Group
const updateGroup = (id, data, callback) => {
    let fields = [];
    let values = [];

    for (const key in data) {
        if (data[key] !== undefined) {
            // only include fields with values
            fields.push(`${key} = ?`);
            values.push(data[key]);
        }
    }

    if (fields.length === 0) {
        return callback(new Error("No fields provided to update"));
    }

    const sql = `
        UPDATE group_master 
        SET ${fields.join(", ")} 
        WHERE group_id = ?
    `;

    values.push(id);

    db.query(sql, values, callback);
};

// Delete Group (only if status is 1)
const deleteGroup = (id, callback) => {
        const checkStatus = `SELECT group_status FROM group_master WHERE group_id = ?`;
        db.query(checkStatus, [id], (err, results) => {
            if (err) return callback(err);
            if (!results.length) return callback({ message: "Not found" });
            if (results[0].group_status !== 1) {
                return callback({
                    message: "Cannot delete. Status is not active.",
                });
            }

            db.query(
                `DELETE FROM group_master WHERE group_id = 1`,
                [id],
                callback
            );
        });
};

module.exports = {
    createGroup,
    getGroups,
    updateGroup,
    deleteGroup,
};
