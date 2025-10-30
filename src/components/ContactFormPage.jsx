import ContactForm from "./ContactForm";

function ContactFormPage ({ onBack, onAddContact, editingContact, onUpdateContact }) {
  
  const handleSubmit = (contactData) => {
    if (editingContact) {
      onUpdateContact(contactData);
    } else {
      onAddContact(contactData);
    }
    onBack();
  };

  return (
    <div>
      <h2>{editingContact ? "Edit Contact" : "Add Contact"}</h2>
      <ContactForm 
        onAddContact={handleSubmit}
        editingContact={editingContact} 
      />
      <button onClick={onBack}>Back to List</button>
    </div>
  );
}

export default ContactFormPage;