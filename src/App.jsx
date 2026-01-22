import React, { useState, useEffect } from 'react';
import { Calendar, DollarSign, FileText, ChefHat, Plus, Trash2, Edit2, Save, X } from 'lucide-react';

// Main App Component - This is the "container" that holds everything
const PersonalOrganizer = () => {
  // useState is like creating a notebook where React remembers information
  // The first part (activeTab) is the current page, the second part (setActiveTab) is how we change pages
  const [activeTab, setActiveTab] = useState('recipes');
  
  // These are our "storage boxes" for different types of data
  const [recipes, setRecipes] = useState([]);
  const [budgetItems, setBudgetItems] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [appointments, setAppointments] = useState([]);
  
  // This tracks which item we're currently editing (null means we're not editing anything)
  const [editingId, setEditingId] = useState(null);

  // useEffect runs when the app first loads - it retrieves saved data from storage
  // Think of it like opening your filing cabinet when you sit down at your desk
  useEffect(() => {
    loadData();
  }, []); // The empty [] means "only run this once when the app starts"

  // Load all our saved data from persistent storage
  const loadData = async () => {
    try {
      // await means "wait for this to finish before continuing"
      // It's like waiting for a file to download before opening it
      const recipesData = await window.storage.get('recipes');
      const budgetData = await window.storage.get('budget');
      const docsData = await window.storage.get('documents');
      const apptData = await window.storage.get('appointments');
      
      // If we found saved data, parse it (convert from text to usable data) and load it
      // JSON.parse is like translating a written list back into organized information
      if (recipesData) setRecipes(JSON.parse(recipesData.value));
      if (budgetData) setBudgetItems(JSON.parse(budgetData.value));
      if (docsData) setDocuments(JSON.parse(docsData.value));
      if (apptData) setAppointments(JSON.parse(apptData.value));
    } catch (error) {
      // If loading fails, we just start with empty lists
      console.log('Starting with empty data');
    }
  };

  // Save data to persistent storage
  // JSON.stringify converts our data into text that can be saved
  const saveData = async (key, data) => {
    try {
      await window.storage.set(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  // Add a new recipe to our list
  const addRecipe = () => {
    // This creates a new recipe object with default (starting) values
    const newRecipe = {
      id: Date.now(), // Unique ID based on current time in milliseconds
      name: 'New Recipe',
      ingredients: '',
      instructions: '',
      prepTime: ''
    };
    // ... means "copy everything from the old array"
    // Then we add our new recipe at the end
    const updated = [...recipes, newRecipe];
    setRecipes(updated);
    saveData('recipes', updated);
    setEditingId(newRecipe.id); // Automatically start editing the new recipe
  };

  // Update an existing recipe
  // map() goes through each recipe and either updates it or leaves it unchanged
  const updateRecipe = (id, field, value) => {
    const updated = recipes.map(recipe => 
      recipe.id === id ? { ...recipe, [field]: value } : recipe
    );
    setRecipes(updated);
    saveData('recipes', updated);
  };

  // Delete a recipe
  // filter() keeps only the recipes whose ID doesn't match the one we're deleting
  const deleteRecipe = (id) => {
    const updated = recipes.filter(recipe => recipe.id !== id);
    setRecipes(updated);
    saveData('recipes', updated);
  };

  // Budget functions work the same way as recipes
  const addBudgetItem = () => {
    const newItem = {
      id: Date.now(),
      category: 'New Category',
      amount: 0,
      description: '',
      date: new Date().toISOString().split('T')[0] // Today's date in YYYY-MM-DD format
    };
    const updated = [...budgetItems, newItem];
    setBudgetItems(updated);
    saveData('budget', updated);
    setEditingId(newItem.id);
  };

  const updateBudgetItem = (id, field, value) => {
    const updated = budgetItems.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setBudgetItems(updated);
    saveData('budget', updated);
  };

  const deleteBudgetItem = (id) => {
    const updated = budgetItems.filter(item => item.id !== id);
    setBudgetItems(updated);
    saveData('budget', updated);
  };

  // Document functions
  const addDocument = () => {
    const newDoc = {
      id: Date.now(),
      title: 'New Document',
      category: 'General',
      notes: '',
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [...documents, newDoc];
    setDocuments(updated);
    saveData('documents', updated);
    setEditingId(newDoc.id);
  };

  const updateDocument = (id, field, value) => {
    const updated = documents.map(doc =>
      doc.id === id ? { ...doc, [field]: value } : doc
    );
    setDocuments(updated);
    saveData('documents', updated);
  };

  const deleteDocument = (id) => {
    const updated = documents.filter(doc => doc.id !== id);
    setDocuments(updated);
    saveData('documents', updated);
  };

  // Appointment functions
  const addAppointment = () => {
    const newAppt = {
      id: Date.now(),
      title: 'New Appointment',
      date: new Date().toISOString().split('T')[0],
      time: '12:00',
      location: '',
      notes: ''
    };
    const updated = [...appointments, newAppt];
    setAppointments(updated);
    saveData('appointments', updated);
    setEditingId(newAppt.id);
  };

  const updateAppointment = (id, field, value) => {
    const updated = appointments.map(appt =>
      appt.id === id ? { ...appt, [field]: value } : appt
    );
    setAppointments(updated);
    saveData('appointments', updated);
  };

  const deleteAppointment = (id) => {
    const updated = appointments.filter(appt => appt.id !== id);
    setAppointments(updated);
    saveData('appointments', updated);
  };

  // Calculate total budget (reduce adds up all the amounts)
  const totalBudget = budgetItems.reduce((sum, item) => sum + Number(item.amount), 0);

  // The return statement is what actually shows up on screen
  // Everything in the return is JSX - it looks like HTML but is actually JavaScript
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Personal Organizer</h1>
          <p className="text-gray-600">Manage your recipes, budget, documents, and appointments all in one place</p>
        </div>

        {/* Tab navigation - these are the buttons that switch between sections */}
        <div className="bg-white rounded-lg shadow-lg mb-6 p-2 flex gap-2 flex-wrap">
          {/* Each button changes the activeTab when clicked */}
          <button
            onClick={() => setActiveTab('recipes')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'recipes' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <ChefHat size={20} />
            Recipes
          </button>
          <button
            onClick={() => setActiveTab('budget')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'budget' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <DollarSign size={20} />
            Budget
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'documents' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FileText size={20} />
            Documents
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === 'appointments' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Calendar size={20} />
            Appointments
          </button>
        </div>

        {/* Main content area - shows different content based on which tab is active */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Recipes Tab */}
          {activeTab === 'recipes' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">My Recipes</h2>
                <button
                  onClick={addRecipe}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Plus size={20} />
                  Add Recipe
                </button>
              </div>
              
              {/* map() creates a card for each recipe in our list */}
              <div className="space-y-4">
                {recipes.map(recipe => (
                  <div key={recipe.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    {editingId === recipe.id ? (
                      // Editing mode - shows input fields
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={recipe.name}
                          onChange={(e) => updateRecipe(recipe.id, 'name', e.target.value)}
                          className="w-full text-xl font-semibold border-b-2 border-indigo-600 focus:outline-none pb-1"
                          placeholder="Recipe name"
                        />
                        <input
                          type="text"
                          value={recipe.prepTime}
                          onChange={(e) => updateRecipe(recipe.id, 'prepTime', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          placeholder="Prep time (e.g., 30 minutes)"
                        />
                        <textarea
                          value={recipe.ingredients}
                          onChange={(e) => updateRecipe(recipe.id, 'ingredients', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          rows="3"
                          placeholder="Ingredients (one per line)"
                        />
                        <textarea
                          value={recipe.instructions}
                          onChange={(e) => updateRecipe(recipe.id, 'instructions', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          rows="4"
                          placeholder="Instructions"
                        />
                        <button
                          onClick={() => setEditingId(null)}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Save size={16} />
                          Done
                        </button>
                      </div>
                    ) : (
                      // View mode - shows the recipe details
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-gray-800">{recipe.name}</h3>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingId(recipe.id)}
                              className="text-indigo-600 hover:text-indigo-800"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => deleteRecipe(recipe.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                        {recipe.prepTime && <p className="text-sm text-gray-600 mb-2">⏱️ {recipe.prepTime}</p>}
                        {recipe.ingredients && (
                          <div className="mb-2">
                            <p className="font-semibold text-gray-700 mb-1">Ingredients:</p>
                            <p className="text-gray-600 whitespace-pre-line">{recipe.ingredients}</p>
                          </div>
                        )}
                        {recipe.instructions && (
                          <div>
                            <p className="font-semibold text-gray-700 mb-1">Instructions:</p>
                            <p className="text-gray-600 whitespace-pre-line">{recipe.instructions}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                {recipes.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No recipes yet. Click "Add Recipe" to get started!</p>
                )}
              </div>
            </div>
          )}

          {/* Budget Tab */}
          {activeTab === 'budget' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Budget Tracker</h2>
                  <p className="text-lg text-indigo-600 font-semibold mt-1">
                    Total: ${totalBudget.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={addBudgetItem}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Plus size={20} />
                  Add Item
                </button>
              </div>
              
              <div className="space-y-4">
                {budgetItems.map(item => (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    {editingId === item.id ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={item.category}
                            onChange={(e) => updateBudgetItem(item.id, 'category', e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                            placeholder="Category"
                          />
                          <input
                            type="number"
                            value={item.amount}
                            onChange={(e) => updateBudgetItem(item.id, 'amount', e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                            placeholder="Amount"
                          />
                        </div>
                        <input
                          type="date"
                          value={item.date}
                          onChange={(e) => updateBudgetItem(item.id, 'date', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                        />
                        <textarea
                          value={item.description}
                          onChange={(e) => updateBudgetItem(item.id, 'description', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          rows="2"
                          placeholder="Description"
                        />
                        <button
                          onClick={() => setEditingId(null)}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Save size={16} />
                          Done
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-lg font-semibold text-gray-800">{item.category}</h3>
                            <span className="text-xl font-bold text-indigo-600">${Number(item.amount).toFixed(2)}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">📅 {item.date}</p>
                          {item.description && <p className="text-gray-600">{item.description}</p>}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingId(item.id)}
                            className="text-indigo-600 hover:text-indigo-800"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => deleteBudgetItem(item.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {budgetItems.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No budget items yet. Click "Add Item" to get started!</p>
                )}
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Important Documents</h2>
                <button
                  onClick={addDocument}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Plus size={20} />
                  Add Document
                </button>
              </div>
              
              <div className="space-y-4">
                {documents.map(doc => (
                  <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    {editingId === doc.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={doc.title}
                          onChange={(e) => updateDocument(doc.id, 'title', e.target.value)}
                          className="w-full text-xl font-semibold border-b-2 border-indigo-600 focus:outline-none pb-1"
                          placeholder="Document title"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={doc.category}
                            onChange={(e) => updateDocument(doc.id, 'category', e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                            placeholder="Category"
                          />
                          <input
                            type="date"
                            value={doc.date}
                            onChange={(e) => updateDocument(doc.id, 'date', e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          />
                        </div>
                        <textarea
                          value={doc.notes}
                          onChange={(e) => updateDocument(doc.id, 'notes', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          rows="4"
                          placeholder="Notes about this document"
                        />
                        <button
                          onClick={() => setEditingId(null)}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Save size={16} />
                          Done
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-800">{doc.title}</h3>
                            <div className="flex gap-3 mt-1">
                              <span className="text-sm bg-indigo-100 text-indigo-800 px-2 py-1 rounded">{doc.category}</span>
                              <span className="text-sm text-gray-600">📅 {doc.date}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingId(doc.id)}
                              className="text-indigo-600 hover:text-indigo-800"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => deleteDocument(doc.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                        {doc.notes && <p className="text-gray-600 mt-2 whitespace-pre-line">{doc.notes}</p>}
                      </div>
                    )}
                  </div>
                ))}
                {documents.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No documents yet. Click "Add Document" to get started!</p>
                )}
              </div>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Appointments</h2>
                <button
                  onClick={addAppointment}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Plus size={20} />
                  Add Appointment
                </button>
              </div>
              
              <div className="space-y-4">
                {appointments.map(appt => (
                  <div key={appt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    {editingId === appt.id ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={appt.title}
                          onChange={(e) => updateAppointment(appt.id, 'title', e.target.value)}
                          className="w-full text-xl font-semibold border-b-2 border-indigo-600 focus:outline-none pb-1"
                          placeholder="Appointment title"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="date"
                            value={appt.date}
                            onChange={(e) => updateAppointment(appt.id, 'date', e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          />
                          <input
                            type="time"
                            value={appt.time}
                            onChange={(e) => updateAppointment(appt.id, 'time', e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          />
                        </div>
                        <input
                          type="text"
                          value={appt.location}
                          onChange={(e) => updateAppointment(appt.id, 'location', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          placeholder="Location"
                        />
                        <textarea
                          value={appt.notes}
                          onChange={(e) => updateAppointment(appt.id, 'notes', e.target.value)}
                          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-indigo-600"
                          rows="3"
                          placeholder="Notes"
                        />
                        <button
                          onClick={() => setEditingId(null)}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Save size={16} />
                          Done
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-800">{appt.title}</h3>
                            <div className="flex gap-3 mt-1 text-gray-600">
                              <span>📅 {appt.date}</span>
                              <span>🕐 {appt.time}</span>
                            </div>
                            {appt.location && <p className="text-gray-600 mt-1">📍 {appt.location}</p>}
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingId(appt.id)}
                              className="text-indigo-600 hover:text-indigo-800"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => deleteAppointment(appt.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                        {appt.notes && <p className="text-gray-600 mt-2 whitespace-pre-line">{appt.notes}</p>}
                      </div>
                    )}
                  </div>
                ))}
                {appointments.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No appointments yet. Click "Add Appointment" to get started!</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalOrganizer;