import React, {useState} from "react";

function ContactListPage({ Contacts, onAddNew, onDeleteContact, onEditContact, onBulkDelete }) {
  const [searchTerm, setSearchTerm]= 
  useState ("");

const filteredContacts = Contacts.filter((contact) => {
  const term = searchTerm.toLowerCase();
  return (
    contact.firstName.toLowerCase().includes(term) ||
    contact.lastName.toLowerCase().includes(term) ||
    contact.email.toLowerCase().includes(term)
  );
}); 

const [selectedContacts, setSelectedContacts] = useState([]);

const toggleSelect = (id) => {
  if (selectedContacts.includes(id)) {
    setSelectedContacts(selectedContacts.filter((cid) => cid !== id));
  } else {
    setSelectedContacts([...selectedContacts, id]);
  }
};

const [showConfirm, setShowConfirm] = useState(false);

const [showSingleConfirm, setShowSingleConfirm] = useState(false);

const [contactToDelete, setContactToDelete] = useState(null);

const [toast, satToast] = useState(null);

  return (
    <div>
      <h2>Contact List</h2>
     <input
    type="text"
    placeholder="...Search by name or email"
    value={searchTerm}
    onChange={(e) =>
      setSearchTerm(e.target.value)}
 />
      <button onClick={onAddNew}>Add New Contact</button>

      <ul>
        {filteredContacts.map((contact) => (
          <li key={contact.id}>
            <input type="checkbox" 
            checked = {selectedContacts.includes(contact.id)}
            onChange={() => toggleSelect(contact.id)}
            />
            {contact.firstName} {contact.lastName} - {contact.email} - {contact.job} - {contact.phone}

            <button className="delete-button"
             onClick={() => {
            setContactToDelete(contact.id);
            setShowSingleConfirm(true);}}> 
             Delete </button>

            <button className="edit-button"
             onClick = {()=> onEditContact(contact.id) }> Edit </button>
          </li>
        ))}
      </ul>
      <button 
  onClick={() => setShowConfirm(true)} 
  disabled={selectedContacts.length === 0} >
  Delete Selected
</button>

{showConfirm && (
  <div className="modal-backdrop">
    <div className="modal">
      <p>Are you sure you want to delete {selectedContacts.length} contacts?</p>
      <button onClick={() => {
        onBulkDelete(selectedContacts);
        setShowConfirm(false);
        setSelectedContacts([]); 
      }}>
        Yes, Delete
      </button>
      <button onClick={() => setShowConfirm(false)}>Cancel</button>
    </div>
  </div>
)}

{showSingleConfirm && (
  <div className="corner-modal">
    <p>Are you sure you want to delete this contact?</p>
    <div className="modal-buttons">
      <button
        onClick={() => {
          onDeleteContact(contactToDelete);
          setShowSingleConfirm(false);
          setContactToDelete(null);
          satToast ("Contact deleted successfully");
          setTimeout(() => satToast(null), 3000)
        }}
      >
        Yes, Delete
      </button>
      <button onClick={() => setShowSingleConfirm(false)}>Cancel</button>
    </div>
  </div>
)}
{toast && (
  <div className="toast">
    <span>{toast}</span>
    <button className="toast-close" onClick={() => setToast(null)}>×</button>
  </div>
)}
    </div>
  );
}
export default ContactListPage ;