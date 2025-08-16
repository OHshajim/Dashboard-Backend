const {
    getContacts,
    getContactById,
    updateContactModal,
    deleteContactModal,
    createContact,
} = require("../models/contactModal");

// 🔹 Create Contact
const AddContact = (req, res) => {
    const { contact_name,added_on, client_id, added_by } =
        req.body;

    if (!contact_name || !client_id || !added_by || !added_on) {
        return res.status(400).json({
            message:
                "Missing required fields",
        });
    }

    createContact(
        req.body,
        (err, result) => {
            if (err) {
                return res
                    .status(500)
                    .json({ message: "DB Insert Error", error: err });
            }

            res.status(201).json({
                message: "✅ Contact created successfully",
                contact_id: result.insertId,
            });
        }
    );
};

// 🔹 Get All Contacts
const getAllContacts = (req, res) => {
    getContacts(req.query, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "DB Error", error: err });
        }

        return res.status(200).json({ contacts: results });
    });
};

// Update contact
const updateContact = (req, res) => {
    const id = req.params.id;
    const data = req.body;

    updateContactModal(id, data, (err, result) => {
        if (err) return res.status(500).json({ message: "DB Error", error: err });
        return res.status(200).json({ message: "Contact updated successfully" });
    });
};

// Delete contact if active
const deleteContact = (req, res) => {
    const id = req.params.id;

    deleteContactModal(id, (err, result) => {
        if (err)
            return res.status(500).json({ message: "DB Error", error: err });
        return res.status(result.status).json({ message: result.message });
    });
};

module.exports = {
    AddContact,
    getAllContacts,
    updateContact,
    deleteContact,
};
