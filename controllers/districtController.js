const {
    getAllDistricts,
    getDistrictById,
    addDistrict,
    updateDistrict,
    deleteDistrict,
} = require("../models/districtModel");

// GET all districts
const fetchDistricts = (req, res) => {
    getAllDistricts(req.query, (err, rows) => {
        if (err) return res.status(500).json({ message: "DB Error", err });
        res.json(rows);
    });
};

// POST new district
const createDistrict = (req, res) => {
    const data = req.body;

    if (!data.district_name || !data.state_id || !data.district_added_by) {
        return res
            .status(400)
            .json({ message: "district_name, state_id and user Id are required" });
    }

    addDistrict(data, (err, result) => {
        if (err) return res.status(500).json({ message: "Insert error", err });
        res.status(201).json({
            message: "District added",
            id: result.insertId,
        });
    });
};

// PUT update
const modifyDistrict = (req, res) => {
    getDistrictById(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ message: "DB Error", err });
        if (!row)
            return res.status(404).json({ message: "District not found" });

        updateDistrict(req.params.id, req.body, (err) => {
            if (err)
                return res.status(500).json({ message: "Update error", err });
            res.json({ message: "District updated" });
        });
    });
};

// DELETE
const removeDistrict = (req, res) => {
    deleteDistrict(req.params.id, (err, result) => {
        if (err) return res.status(500).json({ message: "Delete error", err });
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "District not found" });
        }
        res.json({ message: "District deleted" });
    });
};

module.exports = {
    fetchDistricts,
    createDistrict,
    modifyDistrict,
    removeDistrict,
};
