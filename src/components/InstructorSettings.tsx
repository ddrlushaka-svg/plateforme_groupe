import React, { useState } from "react";
import { Save, Upload } from "lucide-react";

const InstructorSettings: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [paymentValue, setPaymentValue] = useState<string>("");

  return (
    <div className="space-y-8">
      <div className="p-6 bg-white shadow-sm rounded-xl">
        <h2 className="mb-6 text-2xl font-semibold text-gray-900">
          Paramètres du compte instructeur
        </h2>

        {/* Photo de profil */}
        <div className="flex items-center mb-8 space-x-6">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=150"
              alt="Profil instructeur"
              className="object-cover w-24 h-24 border-4 border-blue-100 rounded-full"
            />
            <label className="absolute bottom-0 right-0 p-2 text-white transition-colors bg-blue-600 rounded-full cursor-pointer hover:bg-blue-700">
              <Upload className="w-4 h-4" />
              <input type="file" className="hidden" accept="image/*" />
            </label>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Jean-Pierre Mukendi
            </h3>
            <p className="text-sm text-gray-500">
              Instructeur Expert • Kinshasa, RDC
            </p>
          </div>
        </div>

        {/* Informations personnelles */}
        <form className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Nom complet
              </label>
              <input
                type="text"
                defaultValue="Jean-Pierre Mukendi"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Adresse e-mail
              </label>
              <input
                type="email"
                defaultValue="jean.mukendi@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Numéro de téléphone
              </label>
              <input
                type="tel"
                defaultValue="+243 970 000 123"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Ville / Pays
              </label>
              <input
                type="text"
                defaultValue="Kinshasa, RDC"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Bio professionnelle */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Bio professionnelle
            </label>
            <textarea
              rows={4}
              defaultValue="Développeur full-stack passionné par l’enseignement. J’aide les étudiants à maîtriser React et Node.js à travers des projets concrets et une pédagogie pratique."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Sécurité du compte */}
          <div className="pt-6 mt-8 border-t">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Sécurité du compte
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Ancien mot de passe
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Nouveau mot de passe
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Méthode de paiement */}
          <div className="pt-6 mt-8 border-t">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Méthode de paiement
            </h3>

            <div className="p-6 space-y-4 border border-gray-200 rounded-lg bg-gray-50">
              <p className="mb-2 text-sm text-gray-600">
                Choisissez votre méthode préférée :
              </p>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  { key: "paypal", label: "PayPal", color: "text-blue-600", icon: "💳" },
                  { key: "orangemoney", label: "Orange Money", color: "text-orange-500", icon: "🟧" },
                  { key: "mpesa", label: "M-Pesa", color: "text-green-600", icon: "💚" },
                  { key: "airtelmoney", label: "Airtel Money", color: "text-red-500", icon: "❤️" },
                ].map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setPaymentMethod(option.key)}
                    className={`flex items-center justify-center border rounded-lg py-3 px-4 font-medium transition-all ${
                      paymentMethod === option.key
                        ? "bg-blue-50 border-blue-500 text-blue-700"
                        : "border-gray-300 hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <span className={`mr-2 ${option.color}`}>{option.icon}</span>
                    {option.label}
                  </button>
                ))}
              </div>

              {/* Champ dynamique selon la méthode */}
              <div className="mt-6">
                {paymentMethod === "paypal" && (
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Adresse PayPal
                    </label>
                    <input
                      type="email"
                      placeholder="ex: moncompte@paypal.com"
                      value={paymentValue}
                      onChange={(e) => setPaymentValue(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                {["orangemoney", "mpesa", "airtelmoney"].includes(paymentMethod) && (
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Numéro du compte mobile
                    </label>
                    <input
                      type="tel"
                      placeholder="+243 ..."
                      value={paymentValue}
                      onChange={(e) => setPaymentValue(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                {!paymentMethod && (
                  <p className="text-sm italic text-gray-500">
                    Sélectionnez un mode de paiement pour renseigner vos informations.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="flex justify-end pt-6 mt-8 space-x-4 border-t">
            <button
              type="button"
              className="px-6 py-3 text-gray-700 transition-colors border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex items-center px-6 py-3 space-x-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer les modifications</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InstructorSettings;
