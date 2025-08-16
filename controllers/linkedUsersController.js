const linkedUsersModel = require("../models/linkedUsersModel");

// Create
const addLinkedUser = (req, res) => {
    const { user_id, contact_id, linked_on, linked_by } = req.body;

    if (!user_id || !contact_id || !linked_on || !linked_by) {
        return res.status(400).json({ message: "Missing required fields" });
    }
    
    linkedUsersModel.createLinkedUser(req.body, (err, result) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Insert Error", error: err });
        res.status(201).json({
            message: "✅ Linked User created",
            link_id: result.insertId,
        });
    });
};

// Get All (with filters)
const getAllLinkedUsers = (req, res) => {
    linkedUsersModel.getLinkedUsers(req.query, (err, rows) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Fetch Error", error: err });
        res.status(200).json({ linked_users: rows });
    });
};

// Update
const editLinkedUser = (req, res) => {
    linkedUsersModel.updateLinkedUser(
        req.params.id,
        req.body,
        (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Update Error", error: err });
            res.status(200).json({ message: "✅ Linked User updated" });
        }
    );
};

// Delete
const removeLinkedUser = (req, res) => {
    linkedUsersModel.deleteLinkedUser(req.params.id, (err, result) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Delete Error", error: err });
        if (result.affectedRows === 0) {
            return res
                .status(400)
                .json({ message: "Cannot delete — status is not active" });
        }
        res.status(200).json({ message: "🗑️ Linked User deleted" });
    });
};

module.exports = {
    addLinkedUser,
    getAllLinkedUsers,
    editLinkedUser,
    removeLinkedUser,
};
