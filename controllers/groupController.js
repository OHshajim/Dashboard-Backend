const Group = require("../models/groupModel");

// Create
const addGroup = (req, res) => {

    const { group_name, group_start_date, client_id, started_by } = req.body;

    if (!group_name || !client_id || !started_by || !group_start_date ) {
        return res.status(400).json({ message: "Missing required fields." });
    }

    Group.createGroup(req.body, (err, result) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Insert Error", error: err });
        res.status(201).json({
            message: "✅ Group created successfully",
            group_id: result.insertId,
        });
    });
};

// Get All
const getAllGroups = (req, res) => {
    Group.getGroups(req.query, (err, rows) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Fetch Error", error: err });
        res.status(200).json({ groups: rows });
    });
};

// Update
const editGroup = (req, res) => {
    Group.updateGroup(req.params.id, req.body, (err, result) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Update Error", error: err });
        res.status(200).json({ message: "✅ Group updated successfully" });
    });
};

// Delete
const removeGroup = (req, res) => {
    Group.deleteGroup(req.params.id, (err, result) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Delete Error", error: err });
        if (result.affectedRows === 0) {
            return res
                .status(400)
                .json({
                    message:
                        "❌ Cannot delete — either not found or status is not 1",
                });
        }
        res.status(200).json({ message: "🗑️ Group deleted successfully" });
    });
};

module.exports = {
    addGroup,
    getAllGroups,
    editGroup,
    removeGroup,
};

