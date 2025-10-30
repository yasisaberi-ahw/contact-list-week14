import React, { useState } from "react";
import ContactListPage from "./components/ContactListPage";
import ContactFormPage from "./components/ContactFormPage";
import "./App.css"

function App() {

  const [page, setPage] = 
  useState("list");


const [Contacts, setContacts ] =
 useState ([]);

 const [editingContact, setEditingContact] = 
 useState (null);

const handleAddContact = (newContact) => {
  setContacts([...Contacts, newContact]);
  setPage("list");
};

const handleDeleteContact = (idToDelete) => {
  setContacts(Contacts.filter(c => c.id !== idToDelete));
};

const handleBulkDelete = (idsToDelete) => {
  setContacts(Contacts.filter(c => !idsToDelete.includes(c.id)));
};

const handleEditContact = (idToEdit) => {
  const contactToEdit = Contacts.find(c => c.id === idToEdit);
  setEditingContact(contactToEdit);
  setPage("form")
};

const handleUpdateContact = (updatedContact) => {
  setContacts(Contacts.map(c => 
    c.id === updatedContact.id ? updatedContact : c
  ));
  setEditingContact(null);
  setPage("list");
};

return (
    <div>
      {page === "list" ? (
        <ContactListPage 
          Contacts={Contacts} 
          onAddNew={() => setPage("form")} 
          onDeleteContact = {handleDeleteContact}
          onEditContact = {handleEditContact}
          onBulkDelete = {handleBulkDelete}
        />
      ) : (
        <ContactFormPage 
          onBack={() => setPage("list")} 
          onAddContact={handleAddContact} 
          editingContact={editingContact}
          onUpdateContact={handleUpdateContact}
        />
      )}
    </div>
  );
}

export default App;