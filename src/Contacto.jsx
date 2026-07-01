import './App.css';

function Contacto({ contacto }) {
  const getInitials = (nombre, apellido) => {
    const first = nombre ? nombre.trim().charAt(0).toUpperCase() : '';
    const last = apellido ? apellido.trim().charAt(0).toUpperCase() : '';
    return `${first}${last}` || '?';
  };

  const getAvatarGradient = (name) => {
    const gradients = [
      'linear-gradient(135deg, #aa3bff, #ec4899)', // Purple to Pink
      'linear-gradient(135deg, #3b82f6, #06b6d4)', // Blue to Cyan
      'linear-gradient(135deg, #10b981, #059669)', // Emerald to Dark Green
      'linear-gradient(135deg, #f59e0b, #ef4444)', // Amber to Red
      'linear-gradient(135deg, #8b5cf6, #6366f1)', // Violet to Indigo
      'linear-gradient(135deg, #ec4899, #f43f5e)'  // Pink to Rose
    ];
    let hash = 0;
    const combinedName = `${name || ''}`;
    for (let i = 0; i < combinedName.length; i++) {
      hash = combinedName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % gradients.length;
    return { background: gradients[index] };
  };

  const fullName = `${contacto.nombre || ''} ${contacto.apellido || ''}`.trim() || 'Contacto sin nombre';
  const initials = getInitials(contacto.nombre, contacto.apellido);
  const avatarStyle = getAvatarGradient(fullName);

  return (
    <div className="contacto-card">
      <div className="contacto-avatar" style={avatarStyle}>
        {initials}
      </div>
      <div className="contacto-info">
        <h3 className="contacto-name" title={fullName}>{fullName}</h3>
        {contacto.telefono && (
          <a href={`tel:${contacto.telefono}`} className="contacto-phone" title="Llamar contacto">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="phone-icon">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span>{contacto.telefono}</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default Contacto;