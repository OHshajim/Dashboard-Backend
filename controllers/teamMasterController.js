const TeamMaster = require("../models/teamMasterModel");

exports.create = (req, res) => {
        const {
            contact_id,
            dm_id,
            group_id,
            client_id,
            tm_added_on,
            tm_added_by,
        } = req.body;
    if (!contact_id || !dm_id || !client_id || !tm_added_by || !tm_added_on || !group_id) {
        return res.status(400).json({
            message: "Missing required fields",
        });
    }
    TeamMaster.createTeam(req.body, (err, result) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Insert Error", error: err });
        res.status(201).json({
            message: "✅ Team  added",
            tm_id: result.insertId,
        });
    });
};

exports.getAll = (req, res) => {
    TeamMaster.getAllTeams(req.query, (err, rows) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Fetch Error", error: err });
        res.status(200).json({ TeamMaster_Data: rows });
    });
};

exports.update = (req, res) => {
    TeamMaster.updateTeam(req.params.id, req.body, (err) => {
        if (err)
            return res
                .status(500)
                .json({ message: "DB Update Error", error: err });
        res.status(200).json({ message: "✅ Updated successfully" });
    });
};

exports.delete = (req, res) => {
    TeamMaster.deleteTeam(req.params.id, (err) => {
        if (err)
            return res
                .status(400)
                .json({
                    message: err.message || "DB Delete Error",
                    error: err,
                });
        res.status(200).json({ message: "✅ Deleted successfully" });
    });
};
