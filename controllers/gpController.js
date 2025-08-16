const {
    addGp,
    getAllGps, 
    updateGp,
    deleteGp,
} = require("../models/gpModel");

const gpController = {
    // Create GP
    create: (req, res) => {
        const data = req.body;
        
        if (!data.gp_name || !data.taluk_id || !data.gp_added_by) {
            return res
                .status(400)
                .json({ message: "gp_name, taluk_id and User Id  are required" });
        }

        addGp(data, (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            res.status(201).json({
                message: "GP added",
                gp_id: result.insertId,
            });
        });
    },

    // Get all GPs
    getAll: (req, res) => {
        getAllGps(req.query, (err, rows) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            res.status(200).json(rows);
        });
    },

    // Update GP
    update: (req, res) => {
        const id = req.params.id;
        const data = req.body;

        updateGp(id, data, (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            if (result.affectedRows === 0)
                return res.status(404).json({ message: "GP not found" });
            res.status(200).json({ message: "GP updated" });
        });
    },

    // Soft delete GP
    delete: (req, res) => {
        deleteGp(req.params.id, (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            if (result.affectedRows === 0)
                return res.status(404).json({ message: "GP not found" });
            res.status(200).json({ message: "GP deleted" });
        });
    },
};

module.exports = gpController;
