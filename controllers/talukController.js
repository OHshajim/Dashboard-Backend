const {
    getAllTaluks,
    getTalukById,
    addTaluk,
    updateTaluk,
    deleteTaluk,
} = require("../models/talukModel");

// GET all taluks
const fetchTaluks = (req, res) => {
    getAllTaluks(req.query, (err, rows) => {
        if (err) return res.status(500).json({ message: "DB error", err });
        res.json(rows);
    });
};


// POST create
const createTaluk = (req, res) => {
    const data = req.body;
    if (!data.taluk_name || !data.district_id || !data.taluk_added_by) {
        return res
            .status(400)
            .json({ message: "taluk_name or district_id or User id are required" });
    }

    addTaluk(data, (err, result) => {
        if (err) return res.status(500).json({ message: "Insert error", err });
        res.status(201).json({ message: "Taluk added", id: result.insertId });
    });
};

// PUT update
const modifyTaluk = (req, res) => {
    getTalukById(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ message: "DB error", err });
        if (!row) return res.status(404).json({ message: "Taluk not found" });

        updateTaluk(req.params.id, req.body, (err) => {
            if (err)
                return res.status(500).json({ message: "Update error", err });
            res.json({ message: "Taluk updated" });
        });
    });
};

// DELETE
const removeTaluk = (req, res) => {
    deleteTaluk(req.params.id, (err, result) => {
        if (err) return res.status(500).json({ message: "Delete error", err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Taluk not found" });
        }
        res.json({ message: "Taluk deleted" });
    });
};

module.exports = {
    fetchTaluks,
    createTaluk,
    modifyTaluk,
    removeTaluk,
};
