// ===== CONSTANTES Y VARIABLES =====
const panels = {
  tasks: document.getElementById('tasks-panel'),
  finance: document.getElementById('finance-panel'),
  notes: document.getElementById('notes-panel')
};

const menuItems = document.querySelectorAll('.menu-item');
const notesTextarea = document.querySelector('.notes-textarea');

// ===== FUNCIONALIDAD PRINCIPAL =====

// 1. Cambiar entre paneles
menuItems.forEach(item => {
  item.addEventListener('click', function() {
    // Remover clase 'active' de todos los items
    menuItems.forEach(i => i.classList.remove('active'));
    
    // Añadir 'active' al item seleccionado
    this.classList.add('active');
    
    // Ocultar todos los paneles
    Object.values(panels).forEach(panel => {
      panel.classList.remove('active');
    });
    
    // Mostrar panel correspondiente
    const panelName = this.getAttribute('data-panel');
    panels[panelName].classList.add('active');
  });
});

// 2. Guardar notas automáticamente (LocalStorage)
notesTextarea.addEventListener('input', function() {
  localStorage.setItem('savedNotes', this.value);
});

// Cargar notas guardadas al iniciar
window.addEventListener('DOMContentLoaded', () => {
  const savedNotes = localStorage.getItem('savedNotes');
  if (savedNotes) {
    notesTextarea.value = savedNotes;
  }
  
  // Activar el primer panel por defecto
  document.querySelector('.menu-item').click();
});

// 3. Temporizador de ejemplo para tareas (simulado)
function updateCountdown() {
  const countdownElement = document.querySelector('.time');
  if (countdownElement) {
    // Ejemplo: siempre muestra "2 días 1 hora"
    countdownElement.textContent = '2 días 1 hora';
  }
}

// Actualizar cada minuto
setInterval(updateCountdown, 60000);
updateCountdown(); // Ejecutar inmediatamente

// ===== FUNCIONES ADICIONALES =====
// (Para implementar en futuras actualizaciones)

function addTask() {
  console.log('Función para añadir tareas');
}

function addTransaction() {
  console.log('Función para añadir transacciones');
}