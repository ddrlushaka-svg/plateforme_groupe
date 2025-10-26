import React, { useState } from "react";
import {
  Trash2,
  CheckCircle2,
  XCircle,
  Search,
  Mail,
  MessageSquare,
  Eye,
  X,
} from "lucide-react";

const AdminComments: React.FC = () => {
  // 🗣️ Commentaires des cours
  const [comments, setComments] = useState([
    {
      id: 1,
      user: "Alice",
      course: "React pour débutants",
      content: "Excellent cours !",
      approved: true,
    },
    {
      id: 2,
      user: "Paul",
      course: "Design UX",
      content: "Un peu trop rapide à mon goût.",
      approved: false,
    },
    {
      id: 3,
      user: "Jean",
      course: "Node.js avancé",
      content: "Très instructif 👏",
      approved: true,
    },
  ]);

  // 💬 Messages reçus via le formulaire de contact
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "Grace K.",
      email: "grace@example.com",
      subject: "Partenariat académique",
      content:
        "Bonjour, j’aimerais collaborer avec votre académie pour organiser un séminaire éducatif sur le numérique.",
    },
    {
      id: 2,
      name: "David L.",
      email: "david@example.com",
      subject: "Problème de connexion",
      content:
        "Je n’arrive pas à accéder à mon compte étudiant depuis hier soir. Merci de m’aider.",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<any>(null);

  // ✅ Fonction : approuver / désapprouver un commentaire
  const toggleApproval = (id: number) => {
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, approved: !c.approved } : c))
    );
  };

  // 🗑️ Supprimer commentaire
  const deleteComment = (id: number) => {
    if (window.confirm("Supprimer ce commentaire ?")) {
      setComments(comments.filter((c) => c.id !== id));
    }
  };

  // 🗑️ Supprimer message
  const deleteMessage = (id: number) => {
    if (window.confirm("Supprimer ce message ?")) {
      setMessages(messages.filter((m) => m.id !== id));
    }
  };

  // 🔎 Filtrage (recherche sur commentaires et messages)
  const filteredComments = comments.filter(
    (c) =>
      c.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMessages = messages.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-10 bg-white shadow-sm rounded-xl">
      {/* === SECTION 1 : Commentaires === */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
            <MessageSquare className="w-6 h-6 text-blue-600" />
            Avis et commentaires
          </h2>

          <div className="relative w-full sm:w-1/2">
            <Search className="absolute w-5 h-5 text-gray-400 left-3 top-2.5" />
            <input
              type="text"
              placeholder="Rechercher un avis ou message..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2 pl-10 pr-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <table className="w-full border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-sm text-left text-gray-600">Utilisateur</th>
              <th className="p-3 text-sm text-left text-gray-600">Cours</th>
              <th className="p-3 text-sm text-left text-gray-600">Commentaire</th>
              <th className="p-3 text-sm text-center text-gray-600">Statut</th>
              <th className="p-3 text-sm text-right text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredComments.length > 0 ? (
              filteredComments.map((c) => (
                <tr key={c.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{c.user}</td>
                  <td className="p-3">{c.course}</td>
                  <td className="p-3 text-gray-600">{c.content}</td>
                  <td className="p-3 text-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        c.approved
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {c.approved ? "Approuvé" : "En attente"}
                    </span>
                  </td>
                  <td className="p-3 space-x-2 text-right">
                    <button
                      onClick={() => toggleApproval(c.id)}
                      className={`p-1 rounded ${
                        c.approved
                          ? "text-yellow-600 hover:bg-yellow-50"
                          : "text-green-600 hover:bg-green-50"
                      }`}
                    >
                      {c.approved ? (
                        <XCircle className="w-4 h-4" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => deleteComment(c.id)}
                      className="p-1 text-red-600 rounded hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-4 italic text-center text-gray-500 bg-gray-50"
                >
                  Aucun commentaire trouvé.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* === SECTION 2 : Messages de contact === */}
      <div>
        <h2 className="flex items-center gap-2 mb-4 text-2xl font-bold text-gray-900">
          <Mail className="w-6 h-6 text-blue-600" /> Messages de contact
        </h2>

        <table className="w-full border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-sm text-left text-gray-600">Nom</th>
              <th className="p-3 text-sm text-left text-gray-600">Email</th>
              <th className="p-3 text-sm text-left text-gray-600">Objet</th>
              <th className="p-3 text-sm text-left text-gray-600">Message</th>
              <th className="p-3 text-sm text-right text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMessages.length > 0 ? (
              filteredMessages.map((m) => (
                <tr key={m.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{m.name}</td>
                  <td className="p-3 text-blue-600 underline">{m.email}</td>
                  <td className="p-3">{m.subject}</td>
                  <td className="max-w-xs p-3 text-gray-600 truncate">
                    {m.content.slice(0, 50)}...
                  </td>
                  <td className="p-3 space-x-2 text-right">
                    <button
                      onClick={() => setSelectedMessage(m)}
                      className="p-1 text-blue-600 rounded hover:bg-blue-50"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteMessage(m.id)}
                      className="p-1 text-red-600 rounded hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-4 italic text-center text-gray-500 bg-gray-50"
                >
                  Aucun message reçu.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* === MODAL DE VISUALISATION DU MESSAGE === */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="w-full max-w-lg p-6 bg-white rounded-lg shadow-lg">
            <div className="flex items-center justify-between pb-2 mb-4 border-b">
              <h3 className="text-lg font-semibold text-gray-800">
                Détails du message
              </h3>
              <button
                onClick={() => setSelectedMessage(null)}
                className="text-gray-500 hover:text-red-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <p>
                <strong className="text-gray-700">Nom :</strong>{" "}
                {selectedMessage.name}
              </p>
              <p>
                <strong className="text-gray-700">Email :</strong>{" "}
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="text-blue-600 underline"
                >
                  {selectedMessage.email}
                </a>
              </p>
              <p>
                <strong className="text-gray-700">Objet :</strong>{" "}
                {selectedMessage.subject}
              </p>
              <div className="p-3 mt-2 text-gray-700 border rounded-lg bg-gray-50">
                {selectedMessage.content}
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setSelectedMessage(null)}
                className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminComments;
