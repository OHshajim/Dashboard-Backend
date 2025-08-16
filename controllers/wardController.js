const {
    addWard,
    getAllWards,
    updateWard,
    deleteWard,
} = require("../models/wardModel");

const wardController = {
    // Create Ward
    create: (req, res) => {
        const data = req.body;
        if (!data.ward_name || !data.client_id || !data.gp_id) {
            return res
                .status(400)
                .json({
                    message: "ward_name, client_id, and gp_id are required",
                });
        }

        addWard(data, (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            res.status(201).json({
                message: "Ward added",
                ward_id: result.insertId,
            });
        });
    },

    // Get all Wards
    getAll: (req, res) => {
        const { ward_status } = req.query;
        getAllWards(ward_status,(err, rows) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            res.status(200).json(rows);
        });
    },

    // Update Ward
    update: (req, res) => {
        const id = req.params.id;
        const data = req.body;

        updateWard(id, data, (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            if (result.affectedRows === 0)
                return res.status(404).json({ message: "Ward not found" });
            res.status(200).json({ message: "Ward updated" });
        });
    },

    // Soft delete Ward
    delete: (req, res) => {
        deleteWard(req.params.id, (err, result) => {
            if (err)
                return res
                    .status(500)
                    .json({ message: "DB Error", error: err });
            if (result.affectedRows === 0)
                return res.status(404).json({ message: "Ward not found" });
            res.status(200).json({ message: "Ward deleted" });
        });
    },
};

module.exports = wardController;
