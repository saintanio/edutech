const config = {
  "personnel": [
    {
      "name": "nom",
      "id": "nom",
      "type": "text",
      "placeholder": "nom",
      "required": true
    },
    {
      "name": "prenom",
      "id": "prenom",
      "type": "text",
      "placeholder": "prenom",
      "required": true
    },
    {
      "name": "sexe",
      "id": "sexe",
      "options": [
        "M",
        "F"
      ]
    },
    {
      "name": "date_nais",
      "id": "date_nais",
      "type": "date",
      "min": "0",
      "max": "100",
      "required": true
    },
    {
      "name": "lieu_nais",
      "id": "lieu_nais",
      "type": "text",
      "placeholder": "lieu_nais",
      "required": true
    },
    {
      "name": "nin",
      "id": "nin",
      "type": "text",
      "placeholder": "numero d`identification national",
      "required": true
    },
    {
      "name": "email",
      "id": "email",
      "type": "email",
      "placeholder": "email",
      "required": true
    },
    {
      "name": "poste",
      "id": "poste",
      "options": [
        "administrateur",
        "directeur",
        "coordonnateur",
        "censeur",
        "comptable",
        "secretaire",
        "surveillant",
        "professeur",
        "enseignant",
        "consierge",
        "gardien",
        "menagere"
      ]
    },
    {
      "name": "actif",
      "id": "actif",
      "options": [
        "true",
        "false"
      ]
    }
  ],
  "classes": [
    {
      "name": "annee_scolaire",
      "id": "annee_scolaire",
      "options": years()
    },
    {
      "name": "classe",
      "id": "classe",
      "options": [
        "1e_af",
        "2e_af",
        "3e_af",
        "4e_af",
        "5e_af",
        "6e_af",
        "7e_af",
        "8e_af",
        "9e_af",
        "s_i",
        "s_ii",
        "s_iii",
        "s_iv"
      ]
    },
    {
      "name": "frais_scolaire",
      "id": "frais_scolaire",
      "type": "number",
      "min": "500",
      "max": "150000",
      "placeholder": "frais_scolaire",
      "required": true
    }
  ],
  "cours": [
    {
      "name": "annee_scolaire",
      "id": "annee_scolaire",
      "options": years()
    },
    {
      "name": "classe",
      "id": "classe",
      "options": [
        "1e_af",
        "2e_af",
                "6e_af",
        "7e_af"
      ]
    },
    {
      "name": "symbole",
      "type": "text",
      "id": "symbole",
      "placeholder": "symbole",
      "required": true
    },
    {
      "name": "appellation",
      "type": "text",
      "id": "appellation",
      "placeholder": "appellation",
      "required": true
    },
    {
      "name": "maximum",
      "id": "maximum",
      "type": "number",
      "min": "5",
      "max": "400",
      "placeholder": "maximum",
      "required": true
    },
    {
      "name": "titulaire",
      "type": "email",
      "id": "titulaire",
      "placeholder": "titulaire",
      "required": true
    }
  ],
  "apprenant": [
    {
      "name": "nom",
      "id": "nom",
      "type": "text",
      "placeholder": "nom",
      "required": true
    },
    {
      "name": "prenom",
      "id": "prenom",
      "type": "text",
      "placeholder": "prenom",
      "required": true
    },
    {
      "name": "sexe",
      "id": "sexe",
      "options": [
        "M",
        "F"
      ]
    },
    {
      "name": "date_nais",
      "id": "date_nais",
      "type": "date",
      "min": "1900-01-01",
      "max": "2025-01-01",
      "required": true
    },
    {
      "name": "lieu_nais",
      "id": "lieu_nais",
      "type": "text",
      "placeholder": "lieu_nais",
      "required": true
    },
    {
      "name": "mere",
      "id": "mere",
      "type": "text",
      "placeholder": "mere",
      "required": true
    }
  ],
  "registre": [
    {
      "name": "annee_scolaire",
      "id": "annee_scolaire",
      "options": years()
    },
    {
      "name": "classe",
      "id": "classe",
      "options": [
        "1e_af",
        "2e_af",
        "6e_af",
        "7e_af",
        
      ]
    },
    {
      "name": "matricule",
      "id": "matricule",
      "type": "hidden"
    },
    {
      "name": "parent",
      "id": "parent",
      "type": "text",
      "placeholder": "parent"
    },
    {
      "name": "parent_lien",
      "id": "parent_lien",
      "type": "text",
      "placeholder": "parent_lien"
    },
    {
      "name": "parent_tel",
      "id": "parent_tel",
      "type": "text",
      "placeholder": "parent_tel"
    },
    {
      "name": "provenance_scolaire",
      "id": "provenance_scolaire",
      "type": "text",
      "placeholder": "provenance_scolaire"
    },
    {
      "name": "code_scolaire",
      "id": "code_scolaire",
      "type": "text",
      "placeholder": "code_scolaire"
    },
    {
      "name": "matricule_9e",
      "id": "matricule_9e",
      "type": "text",
      "placeholder": "matricule_9e"
    }
  ],
  "paiements": [
    {
      "name": "annee_scolaire",
      "id": "annee_scolaire",
      "type": "hidden"
    },
    {
      "name": "matricule",
      "id": "matricule",
      "type": "hidden"
    },
    {
      "name": "montant",
      "id": "montant",
      "type": "number",
      "min": "50",
      "max": "50",
      "placeholder": "montant",
      "required": true
    },
    {
      "name": "par",
      "id": "par",
      "type": "text",
      "required": true,
      "placeholder": "par"
    }
  ],
  "bulletin": [
    {
      "name": "annee_scolaire",
      "id": "annee_scolaire",
      "type": "hidden"
    },
    {
      "name": "matricule",
      "id": "matricule",
      "type": "hidden"
    },
    {
      "name": "notes",
      "id": "notes",
      "type": "hidden"
    },
    {
      "name": "examen",
      "id": "examen",
      "options": [
        "examen_1",
        "examen_2",
        "examen_3",
        "examen_4"
      ]
    }
  ]
}

class DB {
  constructor(nomDB, stores = []) {
    this.nomDB = nomDB;
    this.stores = stores;
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.nomDB, 2); // incrémente si déjà 2

      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains("licence")) {
          db.createObjectStore("licence", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("users")) {
          db.createObjectStore("users", { keyPath: "id" });
        }

        this.stores.forEach(s => {
          if (!db.objectStoreNames.contains(s)) {
            const store = db.createObjectStore(s, { keyPath: "id" });

            // Ajouter un index uniquement pour le store "classes"
            if (s === "classes") {
              store.createIndex("parClasse", "classe", { unique: false });
            }
            // Ajouter un index uniquement pour le store "registre"
            if (s === "registre") {
              store.createIndex("parMatricule", "matricule", { unique: false });
            }
            // Ajouter un index uniquement pour le store "paiement"
            if (s === "paiements") {
              store.createIndex("regPaiement", "matricule", { unique: false });
            }
            // Ajouter un index uniquement pour le store "bulletin"
            if (s === "bulletin") {
              store.createIndex("regBulletin", "matricule", { unique: false });
            }
            // Ajouter un index uniquement pour le store "cours"
            if (s === "cours") {
              store.createIndex("lsCours", "classe", { unique: false });
            }
          }
        });
      };

      req.onsuccess = e => {
        this.db = e.target.result;
        resolve();
      };

      req.onerror = () => reject("Erreur d'ouverture");
    });
  }


  async ajouter(store, obj) {
    const id = this.IdUnique(obj);
    const existant = await this.get(store, id);

    // Attribuer un ID unique et une date de mise à jour
    obj.id = id;
    obj.updated_at = new Date().toISOString();

    // Conserver la date de création seulement si nouvel objet
    if (!existant) {
      obj.date = new Date().toLocaleString("sv-SE").replace(" ", "T");
    }

    return new Promise((res, rej) => {
      const tx = this.db.transaction(store, "readwrite");
      tx.objectStore(store).put(obj); // Remplace si existe
      tx.oncomplete = () => {
        if (existant) {
          afficherMessage(`${store} mis à jour.`);
        } else {
          afficherMessage(`${store} ajouté.`);
        }
        res();
      };
      tx.onerror = () => rej("Ajout ou mise à jour échoué");
    });
  }


  async modifier(store, obj) {
    if (!obj.id) {
      afficherMessage("Objet sans ID.");
      return;
    }

    const existant = await this.get(store, obj.id);
    if (!existant) {
      afficherMessage(`${store} inexistant.`);
      return;
    }
      // On conserve la date de création si elle existe
      obj.date = existant.date || new Date().toLocaleString("sv-SE").replace(" ", "T");
      // Mise à jour de la date de modification
      obj.updated_at = new Date().toISOString();

      return new Promise((res, rej) => {
        const tx = this.db.transaction(store, "readwrite");
        tx.objectStore(store).put(obj);
        tx.oncomplete = () => {
          afficherMessage(`${store} modifié.`);
          res();
        };
        tx.onerror = () => rej("Modification échouée");
      });
    
  }

  supprimer(table, id) {
    return new Promise((resolve) => {
      const tx = this.db.transaction(table, "readwrite");
      const store = tx.objectStore(table);
      store.delete(id).onsuccess = () => resolve();
    });
  }

  get(table, id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(table, "readonly");
      const store = tx.objectStore(table);
      const req = store.get(id);
      req.onsuccess = e => resolve(e.target.result);
      req.onerror = e => reject(e);
    });
  }

  async getAll(table) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(table, "readonly");
      const store = tx.objectStore(table);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = e => reject(e);
    });
  }

  IdUnique(data) {

    let today = new Date().toLocaleString("sv-SE").replace(" ", "T");
    let d = today.split("T")[0];
    d = d.split("-");
    let jour = `${d[1]}${d[2]}`

    if ("mere" in data) {
      const base = `${data.nom}${data.prenom}${data.sexe}${data.date_nais}${data.mere}`;
      return this._hash(base);
    }
    else if ("parent" in data) {
      return `${data.annee_scolaire}_${data.matricule}`;
    }
    else if ("montant" in data) {
      return `${data.annee_scolaire}_${data.matricule}_${jour}`;
    }
    else if ("notes" in data) {
      return `${data.annee_scolaire}_${data.matricule}_${data.examen}`;
    }
    else if ("frais_scolaire" in data) {
      const base = `${data.annee_scolaire}${data.classe}`;
      return this._hash(base);
    }
    else if ("nin" in data) {
      const base = `${data.nin}`;
      return this._hash(base);
    }
    else if ("symbole" in data) {
      const base = `${data.annee_scolaire}${data.classe}${data.symbole}`;
      return this._hash(base);
    }
    else if ("effectif" in data) {
      return `${data.annee}`;
    }
    else if ("mot_de_passe" in data) {
      return `${data.email}`;
    }
    else {
      afficherMessage(`${store} inexistant`)
    }

  }
  _hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (h << 5) - h + str.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h).toString().padStart(10, "1");
  }

  async getListeMatiere(classe, annee) {
    const cours = await this.recupererTous("cours");
    return cours.filter(c => c.classe === classe && c.annee_scolaire === annee);
  }

  //pour preremplir le champ montant du formulaire paiements
  async getSolde(matricule, classe) {
    const paiements = await this.getAll("paiements");

    const total = paiements
      .filter(p => p.matricule === matricule)
      .reduce((somme, p) => somme + Number(p.montant), 0);

    const classeInfos = await this.getFraisScolaire(classe)
    const frais = classeInfos?.frais_scolaire || 0;
    const solde = Math.max(frais - total, 0);

    return solde;

  }

  async getVersementTot(matricule) {
    const paiements = await this.getAll("paiements");

    const total = paiements
      .filter(p => p.matricule === matricule)
      .reduce((somme, p) => somme + Number(p.montant), 0);

    return total;

  }

  //a ameliorer pour l'annee avec index
  async getFraisScolaire(classe) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction("classes", "readonly");
      const store = tx.objectStore("classes");
      const index = store.index("parClasse");
      const req = index.get(classe);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async getDernierPaiement(matricule) {
    const paiements = await this.getAll("paiements");
    const paiementsEleve = paiements
      .filter(p => p.matricule === matricule)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    return paiementsEleve[0] || null;
  }

  async compterEffectif(annee) {
    const tous = await gestionnaire.getAll("registre");
    return tous.filter(r => r.annee_scolaire === annee).length;
  }

  // Vérifie la validité de la licence avant ajout dans 'registre'
  async controlEffectif(annee) {
    const licence = await this.get("licence", annee);
    if (!licence) throw new Error("Aucune licence active pour cette année.");

    const effectif = this.compterEffectif(annee)

    if (effectif >= licence.effectif) {
      throw new Error("Effectif maximum atteint pour cette licence.");
    }

  }

  // Verifier si apprenant peut etre supprime
  async peutSupprimerApprenant(id) {
    const registres = await this.getAll("registre");
    return !registres.some(r => r.matricule === id);
  }

  async peutSupprimerRegistre(registreId) {
    const [annee_scolaire, matricule] = registreId.split("_");

    const paiements = await this.getAll("paiements");
    const bulletins = await this.getAll("bulletin");

    const aDesPaiements = paiements.some(p => p.annee_scolaire === annee_scolaire && p.matricule === matricule);
    const aDesBulletins = bulletins.some(b => b.annee_scolaire === annee_scolaire && b.matricule === matricule);

    return !(aDesPaiements || aDesBulletins);
  }

  async importer(donnees) {
    for (let data of donnees) {
      //si on souhaite importer dans d'autre on dois amelioer cela 
      await this.ajouter("apprenant", data);
    }
    afficherMessage("Importation terminée");
  }

  async exporterBD(nomBD) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(nomBD);
      request.onsuccess = async (event) => {
        const db = event.target.result;
        const exportData = {};
        const storeNames = db.objectStoreNames;

        const tx = db.transaction(storeNames, "readonly");

        let remaining = storeNames.length;
        for (let storeName of storeNames) {
          const store = tx.objectStore(storeName);
          const getAllReq = store.getAll();
          getAllReq.onsuccess = () => {
            exportData[storeName] = getAllReq.result;
            if (--remaining === 0) {
              const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = nomBD + ".json";
              a.click();
              URL.revokeObjectURL(url);
              resolve();
            }
          };
          getAllReq.onerror = reject;
        }
      };
      request.onerror = reject;
    });
  }

  async importerBD(fichier) {
    const texte = await fichier.text();
    const donnees = JSON.parse(texte);

    for (const storeName in donnees) {
      const records = donnees[storeName];
      for (const item of records) {
        try {
          await this.ajouter(storeName, item);
        } catch (e) {
          console.error(`Erreur en important dans ${storeName}`, e);
        }
      }
    }

    afficherMessage("Importation terminée !");
  }
  // ----------------------------------semi auto-----------------------
  async sauvegarder() {
    db.onsuccess = async function () {
      const database = this.result;
      const stores = Array.from(database.objectStoreNames);
      const backup = {};

      const tx = database.transaction(stores, "readonly");

      await Promise.all(stores.map(store => {
        return new Promise((resolve, reject) => {
          const req = tx.objectStore(store).getAll();
          req.onsuccess = () => {
            backup[store] = req.result;
            resolve();
          };
          req.onerror = reject;
        });
      }));

      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const date = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `edumod-backup-${date}.json`;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };
  }

  restaurer(fichier) {
    const lecteur = new FileReader();
    lecteur.onload = async function (e) {
      const contenu = JSON.parse(e.target.result);
      const stores = Object.keys(contenu);

      const tx = this.transaction(stores, "readwrite");

      for (let store of stores) {
        const objectStore = tx.objectStore(store);
        for (let objet of contenu[store]) {
          objectStore.put(objet); // remplace ou ajoute
        }
      }

      tx.oncomplete = () => afficherMessage("Restauration terminée.");
      tx.onerror = () => afficherMessage("Erreur lors de la restauration.");
    };

    lecteur.readAsText(fichier);
  }
  // ===========================backup=======================
  async backup() {
    const backup = {};

    for (let store of this.stores) {
      backup[store] = await this.getAll(store);
    }

    const blob = new Blob([JSON.stringify(backup)], { type: "application/json" });
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const ref = firebase.storage().ref(`backups/edutech-${timestamp}.json`);
    await ref.put(blob);
    afficherMessage("✅ Backup envoyé dans Firebase Storage");

  }

}

export class SyncManager {
  constructor(gestionnaire, firestore) {
    this.gestionnaire = gestionnaire;
    this.firestore = firestore;
  }

  // 🔼 Synchroniser du local vers Firestore
  async synchroniserStore(store) {
    const datas = await this.gestionnaire.getAll(store);

    for (let obj of datas) {
      if (!obj.id) continue;
      const ref = doc(this.firestore, store, obj.id);
      const snap = await getDoc(ref);

      const localDate = new Date(obj.updated_at);
      const distantDate = snap.exists() ? new Date(snap.data().updated_at) : null;
      console.log(localDate > distantDate, localDate, distantDate)
      if (!snap.exists() || (localDate > distantDate)) {
        await setDoc(ref, obj);
      }
    }
    afficherMessage(`☁ Sync vers cloud : ${store}`);
  }

  // ⬇ Synchroniser depuis Firestore vers local
  async synchroniserStoreDepuisCloud(store, lireCloud) {
    const datas = await lireCloud();
    for (let obj of datas) {
      if (!obj.id) continue;

      const local = await this.gestionnaire.get(store, obj.id);
      const distantDate = new Date(obj.updated_at);
      const localDate = local ? new Date(local.updated_at) : null;
      //=========================================================
      // ✅ Si local inexistant ou distant plus récent
      if (!local || distantDate > localDate) {
        if (local) {
          await this.gestionnaire.modifier(store, obj);
          afficherMessage(`⬇ Mis à jour localement : ${store} (${obj.id})`);
        } else {
          await this.gestionnaire.ajouter(store, obj);
          afficherMessage(`⬇ Ajouté localement : ${store} (${obj.id})`);
        }
      } else {
        afficherMessage(`⏩ Aucune mise à jour pour ${store} (${obj.id})`);
      }

      afficherMessage(`📥 Synchronisation depuis cloud : ${store}`);
    }

  }

  async syncTout() {
    const stores = ["apprenant", "registre", "paiements", "bulletin"];
    for (let store of stores) {
      const lireCloud = async () => {
        const snap = await getDocs(collection(this.firestore, store));
        return snap.docs.map(doc => doc.data());
      };
      await this.synchroniserStoreDepuisCloud(store, lireCloud);
      await this.synchroniserStore(store);
    }
    afficherMessage("✅ Synchronisation complète terminée");
  }
}

export const gestionnaire = new DB("Edutech", Object.keys(config));

export function years() {
  const date = new Date();
  const year = date.getFullYear();
  const n1 = ((year * 1) - 2) + "-" + ((year * 1) - 1);
  const n2 = ((year * 1) - 1) + "-" + ((year * 1));
  const n3 = (year * 1) + "-" + ((year * 1) + 1);
  const n4 = ((year * 1) + 1) + "-" + ((year * 1) + 2);
  return [n1, n2, n3, n4];
}

export function ouvrirApercuHTML(titre, contenuHTML, orientation = "portrait") {
  const fenetre = window.open("", "_blank");

  fenetre.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${titre}</title>
      <style>
        @page  size:${orientation}; margin: 0.3in 1in; }
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      </style>
    </head>
    <body>${contenuHTML}</body>
    </html>
  `);

  fenetre.document.close();

  return fenetre;
}

export function afficherMessage(texte, duree = 3000) {
  const box = document.getElementById("message-box");
  if (!box) return;
  box.textContent = texte;
  box.style.display = "block";       // 👈 Assure qu'elle est visible
  box.style.opacity = 1;
  clearTimeout(box._timeout);
  box._timeout = setTimeout(() => {
     box.style.display = "none";    // 👈 Cache après fondu
    box.style.opacity = 0;
  }, duree);
}

export async function chargerFirebase() {
  try {
    const { initializeApp } = await import("https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js");
    const { getFirestore,collection, doc, setDoc, getDocs } = await import("https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js");
    console.log("✅ Firebase CDN chargé");
    return { initializeApp, getFirestore,collection, doc, setDoc, getDocs };
  } catch (e) {
    console.warn("⚠ Échec CDN, chargement local...");
    const { initializeApp } = await import("./js/libs/firebase-app.js");
    const { getFirestore,collection, doc, setDoc, getDocs } = await import("./js/libs/firebase-firestore.js");
    console.log("✅ Firebase local chargé");
    return { initializeApp, getFirestore,collection, doc, setDoc, getDocs };
  }
}

export const messageInfos = `
  <div style="border: 1px solid #2196F3; background: #E3F2FD; padding: 1rem; border-radius: 6px; font-family: Arial;">
    <h3 style="color: #0D47A1; margin-top: 0;">📌 Important : Enregistrement vs Inscription</h3>
    
    <p style="margin-top: 1em;"><strong>👤 Enregistrement d’un élève (illimité & gratuit)</strong><br>
    ➤ Ajoutez les informations personnelles des élèves (nom, prénom, date de naissance,  etc.).<br>
    ➤ Cette opération est gratuite et sans limite.</p>

    <p style="margin-top: 1em;"><strong>📝 Inscription scolaire (limitée selon le quota payé)</strong><br>
    ➤ Associez l’élève à une classe pour l’année scolaire en cours.<br>
    ➤ Le montant à prévoir par inscription est de <strong>$2 US</strong>. La limite dépend du forfait activé.</p>

    <p style="margin-top: 1em;"><strong>🎯 Sécuriser les données</strong><br>
    ✔ <span>&#9729; Sauvegarde Cloud</span> (firestore) automatique</p>
  </div>
`;

export const evaluations = [
  { id: "controle_1", label: "1er Contrôle" },
  { id: "controle_2", label: "2e Contrôle" },
  { id: "controle_3", label: "3e Contrôle" },
  { id: "controle_4", label: "4e Contrôle" },
  { id: "janvier", label: "Janvier" },
  { id: "fevrier", label: "Février" },
  { id: "mars", label: "Mars" },
  { id: "avril", label: "Avril" },
  { id: "mai", label: "Mai" },
  { id: "juin", label: "Juin" },
  { id: "juillet", label: "Juillet" },
  { id: "aout", label: "Août" },
  { id: "septembre", label: "Septembre" },
  { id: "octobre", label: "Octobre" },
  { id: "novembre", label: "Novembre" },
  { id: "decembre", label: "Décembre" },
  { id: "trimestre_1", label: "1er Trimestre" },
  { id: "trimestre_2", label: "2e Trimestre" },
  { id: "trimestre_3", label: "3e Trimestre" }
];

let currentPage = 1;
let rowsPerPage = 10;
let dataTable = []; // tableau global à paginer


export function remplirTableau(store, data, gestionnaire) {
  const tableau = document.querySelector("#tableau");
  if (!Array.isArray(data) || data.length == 0) return;

  tableau.innerHTML = "";

  // const fields = Object.keys(data[0]);
  const fields = config[store].map(champ => champ.name); //recuperation des colonnes

  let thead = document.createElement("thead");
  let thr = document.createElement("tr");
  for (let field of fields) {
    if (field == "provenance_scolaire"
      || field == "code_scolaire"
      || field == "matricule_9e"
      || field == "id"
      || field == "date") continue;

    let th = document.createElement("th");
    field = field.charAt(0).toUpperCase() + field.slice(1)
    th.innerHTML = field;
    thr.appendChild(th);
  }
  let h = document.createElement("th");
  h.classList = "action";
  h.innerHTML = "Actions";
  thr.appendChild(h);

  thead.appendChild(thr);
  tableau.appendChild(thead);


  data.forEach(e => {
    if (!e || typeof e !== "object") return; // Sécurité

    const tr = document.createElement("tr");
    let line = "";
    for (let field of fields) {
      if (field == "provenance_scolaire"
        || field == "code_scolaire"
        || field == "matricule_9e"
        || field == "id"
        || field == "date") continue;

      line += `<td>${e[field]}</td>`;
      if (e.photo) {
        line += `<td><img src="${e.photo}" alt="photo" style="width:50px;"></td>`;
      }
    }
    // let autre_btn = (store == "apprenant") ? `<button data-id="${e.id}" class="inscrire">&#174;</button>` : "";
    let autre_btn = (store == "apprenant") ? `<section title="Inscription" data-id="${e.id}" class="inscrire">&#174;</section>` : "";
    tr.innerHTML = `${line}
      <td>
      <div class="dropdown"><div class="dropbtn">⋮</div><div class="dropdown-content">
          <section title="Editer" data-id="${e.id}" class="modifier">&#128393;</section>
          <section title="Effacer" data-id="${e.id}" class="supprimer">&#128465;</section>
          ${autre_btn}
        </div></div>
      </td>`;

    tableau.appendChild(tr);
  });

  tableau.querySelectorAll(".supprimer").forEach(btn => {
    btn.onclick = async e => {

      //------------------------------------------------
      if (store === "apprenant") {
        if (!(await gestionnaire.peutSupprimerApprenant(e.target.dataset.id))) {
          alert("Impossible de supprimer : cet apprenant est lié à un registre.");
          return;
        }
      }
      if (store === "registre") {
        if (!(await gestionnaire.peutSupprimerRegistre(e.target.dataset.id))) {
          alert("Impossible de supprimer : ce registre a des paiements ou bulletins.");
          return;
        }
      }

      if (confirm("Supprimer définitivement ?")) {
        await gestionnaire.supprimer(store, e.target.dataset.id);
        afficherTout(store, gestionnaire);
      }

      //------------------------------------------------------

    };
  });

  tableau.querySelectorAll(".modifier").forEach(btn => {
    btn.onclick = async e => {
      const eleve = await gestionnaire.get(store, e.target.dataset.id);
      const form = new Formulaire(store);
      form.Remplir(eleve);

      if (eleve) {
        // Remplir les champs...
        document.getElementById("enregistrer").textContent = "Modifier";
      } else {
        document.getElementById("enregistrer").textContent = "Ajouter";
      }

    };
  });

  tableau.querySelectorAll(".inscrire").forEach(btn => {
    btn.onclick = async e => {
      window.s = "registre";
      const form = new Formulaire(window.s);
      // Préremplir le champ matricule
      form.entite.forEach(champ => {
        if (champ.id === "matricule") {
          champ.value = e.target.dataset.id;
        }
      });

      await form.Creer();
      afficherTout(window.s, gestionnaire, { matricule: e.target.dataset.id });

    };
  });

  tableau.querySelectorAll(".payer").forEach(btn => {
    btn.onclick = async e => {
      window.s = "paiements";
      const form = new Formulaire(window.s);
      const registre = await gestionnaire.get("registre", e.target.dataset.id);
      let solde = await gestionnaire.getSolde(e.target.dataset.id, registre.classe);

      // D'abord créer le formulaire (form.entite sera rempli)
      await form.Creer();

      // Ensuite préremplir les champs dans le DOM directement
      form.entite.forEach(champ => {
        const input = document.getElementById(champ.id);
        if (!input) return;

        if (champ.id === "matricule") input.value = e.target.dataset.id;
        if (champ.id === "annee_scolaire") input.value = registre.annee_scolaire;
        if (champ.id === "montant") input.max = solde;
      });
      afficherTout(window.s, gestionnaire, { matricule: e.target.dataset.id });
    };
  });

  tableau.querySelectorAll(".noter").forEach(btn => {
    btn.onclick = async e => {
      window.s = "bulletin";
      const form = new Formulaire(window.s);
      const registre = await gestionnaire.get("registre", e.target.dataset.id);
      Window.annee = registre.annee_scolaire;
      Window.classe = registre.classe;
      // D'abord créer le formulaire (form.entite sera rempli)
      await form.Creer();

      // Ensuite préremplir les champs dans le DOM directement
      form.entite.forEach(champ => {
        const input = document.getElementById(champ.id);
        if (!input) return;

        if (champ.id === "matricule") input.value = e.target.dataset.id;
        if (champ.id === "annee_scolaire") input.value = registre.annee_scolaire;
      });
      afficherTout(window.s, gestionnaire, { matricule: e.target.dataset.id });
    };
  });

}

export async function afficherTout(store, gestionnaire, filtre = {}) {
  const all = await gestionnaire.getAll(store);
  let data = all;

  if (typeof filtre === "string" && filtre.trim() !== "") {
    const search = filtre.toLowerCase();
    data = all.filter(e => e.nom?.toLowerCase().includes(search));
  }

  if (typeof filtre === "object") {
    if (filtre.matricule) {
      data = data.filter(e => e.matricule === filtre.matricule);
    }
    if (filtre.nom) {
      const search = filtre.nom.toLowerCase();
      data = data.filter(e => e.nom?.toLowerCase().includes(search));
    }
  }
  dataTable = data;
  // remplirTableau(store, data, gestionnaire);
  afficherPage(store, gestionnaire, currentPage);
}

export function afficherPage(store, gestionnaire, page) {
  const start = (page - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const pageData = dataTable.slice(start, end);
  // remplirTableau(pageData); // ta fonction actuelle
  remplirTableau(store, pageData, gestionnaire);
  afficherPagination(dataTable, store, gestionnaire,);
}

function afficherPagination(data, store, gestionnaire,) {
  const rowsPerPage = 10;
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const container = document.getElementById("pagination");
  container.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.onclick = () => {
      currentPage = i;
      afficherPage(store, gestionnaire, currentPage);
    };
    if (i === currentPage) btn.classList.add("actif");
    container.appendChild(btn);
  }
}


export class Formulaire {
  constructor(store) {
    this.store = store;
    this.entite = config[store];
  }

  async Creer() {
    const form = document.getElementById("formulaire");
    form.classList.add("triple");
    form.innerHTML = '<input type="hidden" id="id">';

    // 1. Générer les champs de config

    this.entite.forEach(c => {
      let input;

      const label = document.createElement("label");
      const paragraphe = document.createElement("p");
      if (c.type != "hidden") {
        label.textContent = c.name.charAt(0).toUpperCase() + c.name.slice(1) + ": ";
        label.for = c.name;
      }
      paragraphe.appendChild(label);

      if (c.options) {
        input = document.createElement("select");
        input.id = c.id;
        c.options.forEach(opt => {
          const option = document.createElement("option");
          option.value = opt;
          option.textContent = opt;
          input.appendChild(option);
        });

        // Remplir dynamiquement classes pour registre
        if (c.name === "annee_scolaire" && this.store === "registre" || c.name === "annee_scolaire" && this.store === "cours") {
          input.addEventListener("change", async e => {
            const annee = e.target.value;
            const lsClasse = await gestionnaire.getAll("classes");
            const classesFiltrees = lsClasse.filter(c => c.annee_scolaire === annee);
            const selectClasse = form.querySelector('[id="classe"]');
            if (selectClasse) {
              selectClasse.innerHTML = "";
              classesFiltrees.forEach(c => {
                const opt = document.createElement("option");
                opt.value = c.classe;
                opt.textContent = c.classe;
                selectClasse.appendChild(opt);
              });
            }
          });
        }
      } else {
        input = document.createElement("input");
        input.type = c.type || "text";
        input.id = c.id;
        if (c.placeholder) input.placeholder = c.placeholder;
        if (c.required) input.required = true;
        if (c.min) input.min = c.min;
        if (c.max) input.max = c.max;
      }

      if (c.value !== undefined) input.value = c.value;
      paragraphe.appendChild(input);
      // label.appendChild(input);
      // form.appendChild(label);
      form.appendChild(paragraphe);
      // form.appendChild(document.createElement("br"));
    });


    if (this.store === "bulletin") {
      const examenInput = form.querySelector("#examen");
      if (examenInput) {
        examenInput.addEventListener("change", () => {
          this.genererChampsNotes(form);
        });
      }
    }


    // 2. Générer les champs de notes (initial)
    if (this.store === "bulletin") {
      await this.genererChampsNotes(form);
    }

    document.getElementById("enregistrer").classList.remove('notshow');
    document.getElementById("fieldset").classList.remove('notshow');
  }

  Lire() {
    const e = {};
    const id = document.getElementById("id")?.value;
    if (id) e.id = id;
    this.entite.forEach(c => {
      const input = document.getElementById(c.id);
      if (input) {
        e[c.id] = input.value;
      } else {
        console.warn(`Champ manquant dans le DOM : ${c.id}`);
      }
    });
    //=====================================seulement pour notes=======================================
    if (window.s == "bulletin") {
      const notes = {};
      document.querySelectorAll("input[id^='note_']").forEach(input => {
        const symbole = input.name;
        notes[symbole] = Number(input.value) || 0;;
      });

      e.notes = notes;
    }
    return e;
  }

  Remplir(e) {
    document.getElementById("id").value = e.id || "";
    this.entite.forEach(c => {
      document.getElementById(c.id).value = e[c.id] || "";
    });

    // Préremplir les notes
    if (this.store === "bulletin" && e.notes) {
      console.log(Object.entries(e.notes));
      Object.entries(e.notes).forEach(([symbole, valeur]) => {
        const input = document.getElementById(`note_${symbole}`);
        if (input) input.value = valeur;
      });
    }

  }

  async genererChampsNotes(form) {
    // Supprimer anciens champs notes (marqués par une classe spéciale)
    form.querySelectorAll(".champ-note").forEach(el => el.remove());

    const cours = await gestionnaire.getAll("cours");
    const coursFiltres = cours.filter(c => c.annee_scolaire === Window.annee && c.classe === Window.classe);

    coursFiltres.forEach(c => {
      const label = document.createElement("label");
      label.textContent = `${c.appellation} (${c.symbole}) : `;
      label.classList.add("champ-note");

      const input = document.createElement("input");
      input.type = "number";
      input.min = 0;
      input.max = c.maximum;
      input.id = "note_" + c.symbole;
      input.name = c.symbole;
      input.placeholder = c.appellation;
      input.classList.add("champ-note");

      label.appendChild(input);
      form.appendChild(label);
      form.appendChild(document.createElement("br")).classList.add("champ-note");

    });

  }

  async optionAnnee(champ) {
    const data = await gestionnaire.getAll("classes");
    const valeurs = [...new Set(data.map(e => e[champ]))];
    return valeurs;
  }

  creerSelect(nom, options) {
    const label = document.createElement("label");
    label.textContent = nom + ": ";
    const select = document.createElement("select");
    select.id = nom;
    options.forEach(o => {
      const opt = document.createElement("option");
      opt.value = o.id;
      opt.textContent = o.label;
      select.appendChild(opt);
    });
    label.appendChild(select);
    return { label, select };
  }

  creerInput(nom) {
    const label = document.createElement("label");
    label.textContent = nom + ": ";
    const input = document.createElement("input");
    input.name = nom;
    input.id = nom;
    input.type = "text";
    input.placeholder = nom;
    input.required = true;
    label.appendChild(input);
    return { label, input };
  }

  async getRegistres(annee, classe) {
    const registres = await gestionnaire.getAll("registre");
    return registres.filter(r => r.annee_scolaire === annee && r.classe === classe);
  }



}

export class Palmares extends Formulaire {

  async creerPalmares() {
    const form = document.getElementById("formulaire");
    form.classList.add("triple");
    form.innerHTML = "";

    const { label: labelAnnee, select: selectAnnee } = this.creerSelect("annee_scolaire", await this.optionAnnee("annee_scolaire"));
    const { label: labelClasse, select: selectClasse } = this.creerSelect("classe", await this.optionAnnee("classe"));
   const { label: labelExamen, select: selectExamen } = this.creerSelect("examen", evaluations);

    form.append(labelAnnee, labelClasse, labelExamen);

    const boutonCharger = document.createElement("button");
    boutonCharger.textContent = "Etablir palmarès";
    boutonCharger.style = "align-self: flex-end";
    form.appendChild(boutonCharger);

    const boutonAfficher = document.createElement("button");
    boutonAfficher.textContent = "Afficher palmarès";
    boutonAfficher.style = "align-self: flex-end";
    form.appendChild(boutonAfficher);

    boutonAfficher.addEventListener("click", async () => {
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      await this.afficherPalmares(selectAnnee.value, selectClasse.value, selectExamen.value);
    })

    boutonCharger.onclick = async e => {
      e.preventDefault();
      form.classList.remove("triple");
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      const annee = selectAnnee.value;
      const classe = selectClasse.value;
      const examen = selectExamen.value;
      form.innerHTML = "";

      const registres = await this.getRegistres(annee, classe);
      const cours = (await gestionnaire.getAll("cours")).filter(c => c.annee_scolaire === annee && c.classe === classe);

      const tablecontainer = document.createElement("div");
      tablecontainer.classList = "table-container"
      const table = document.createElement("table");
      const thead = document.createElement("thead");
      const headerRow = document.createElement("tr");

      headerRow.innerHTML = "<th>Nom</th><th>Prénom</th>";
      for (let c of cours) {
        const th = document.createElement("th");
        th.textContent = c.appellation;
        headerRow.appendChild(th);
      }
      thead.appendChild(headerRow);
      table.appendChild(thead);

      const tbody = document.createElement("tbody");

      for (let registre of registres) {
        const row = document.createElement("tr");
        const apprenant = await gestionnaire.get("apprenant", registre.matricule);

        row.innerHTML = `<td>${apprenant.nom}</td><td>${apprenant.prenom}</td>`;

        const bulletin = await gestionnaire.get("bulletin", `${registre.matricule}_${examen}`);

        for (let c of cours) {
          const td = document.createElement("td");
          const input = document.createElement("input");
          input.type = "number";
          input.min = 0;
          input.max = c.maximum;
          input.name = `${registre.matricule}_${c.symbole}`;
          input.placeholder = c.appellation;
          if (bulletin?.notes?.[c.symbole]) {
            input.value = bulletin.notes[c.symbole];
          }
          input.required = true;
          td.appendChild(input);
          row.appendChild(td);

        }


        tbody.appendChild(row);
      }

      table.appendChild(tbody);
      tablecontainer.appendChild(table);
      form.appendChild(tablecontainer);

      const enregistrer = document.createElement("button");
      enregistrer.textContent = "Enregistrer les notes";
      enregistrer.onclick = async ev => {
        ev.preventDefault();

        for (let registre of registres) {
          const notes = {};
          for (let c of cours) {
            const champ = form.querySelector(`[name='${registre.matricule}_${c.symbole}']`);
            if (!champ.reportValidity()) return;
            notes[c.symbole] = parseFloat(champ?.value || 0);
          }
          await gestionnaire.ajouter("bulletin", {
            id: `${registre.matricule}_${examen}`,
            matricule: registre.matricule,
            annee_scolaire: annee,
            classe: classe,
            examen,
            notes
          });
        }
        alert("Enregistré !");

      };
      form.appendChild(enregistrer);
    };

  }

  async afficherPalmares(annee, classe, examen) {

    const registres = await this.getRegistres(annee, classe);
    const cours = (await gestionnaire.getAll("cours")).filter(c => c.annee_scolaire === annee && c.classe === classe);

    const palmares = [];
    for (let registre of registres) {
      const apprenant = await gestionnaire.get("apprenant", registre.matricule);
      const bulletin = await gestionnaire.get("bulletin", `${registre.annee_scolaire}_${registre.matricule}_${examen}`);
      if (!bulletin?.notes) continue;

      let total = 0;
      let maxTotal = 0;
      const notes = [];

      for (let c of cours) {
        const note = parseFloat(bulletin.notes[c.symbole] || 0);
        total += note;
        maxTotal += parseFloat(c.maximum);
        notes.push({ matiere: c.appellation, note });
      }

      const moyenne = (total / maxTotal) * 10;
      let mention = "";

      if (moyenne >= 8) mention = "Très Bien";
      else if (moyenne >= 7) mention = "Bien";
      else if (moyenne >= 6) mention = "Assez Bien";
      else if (moyenne >= 5) mention = "Passable";
      else mention = "Insuffisant";

      palmares.push({
        nom: apprenant.nom,
        prenom: apprenant.prenom,
        notes,
        moyenne: moyenne.toFixed(2),
        mention
      });


    }

    palmares.sort((a, b) => b.moyenne - a.moyenne);
    // En-tête
    let headerRow = `<tr><th>Nom</th><th>Prénom</th>`;
    let lignes = "";
    for (let c of cours) {
      headerRow += `<th>${c.appellation}</th>`;
    }
    headerRow += `<th>Moyenne</th><th>Mention</th></tr>`;
    // Lignes élèves
    for (let eleve of palmares) {
      let row = `<tr>
      <td>${eleve.nom}</td>
      <td>${eleve.prenom}</td>`;
      for (let c of cours) {
        const note = eleve.notes.find(n => n.matiere === c.appellation)?.note ?? "-";
        row += `<td>${note}</td>`;
      }

      row += `<td>${eleve.moyenne}</td><td>${eleve.mention}</td></tr>`;
      lignes += row;

    }


    const contenu = `
<html>

<head>
    <link rel="stylesheet" href="./src/css/palmares.css" />
</head>

<body>
    <div class="bulletin">
        <div class="entete">
            <img src="./src/images/logo.png" class="logo" />
            <div class="infos-ecole">
                <h2>École Exemple</h2>
                <p>Année scolaire :${annee}</p>
                <p>Palmares : ${classe}</p>
                <p>Examen : ${examen}</p>
            </div>
        </div>

        <table class="notes">
            <thead>
                ${headerRow}
            </thead>
            <tbody>${lignes}
            </tbody>
        </table>

        <div class="signature">La direction</div>
    </div>
</body>

</html>
`;
    const fenetre = ouvrirApercuHTML("Palmares Classe", contenu, "landscape");
    // Attendre que le contenu charge avant impression
    fenetre.onload = () => fenetre.print();

  }

}

export class Effectif extends Formulaire {

  async creerListe() {

    const form = document.getElementById("formulaire");
    form.classList.add("triple");
    form.innerHTML = "";


    const { label: labelAnnee, select: selectAnnee } = this.creerSelect("annee_scolaire", await this.optionAnnee("annee_scolaire"));
    const { label: labelClasse, select: selectClasse } = this.creerSelect("classe", await this.optionAnnee("classe"));

    form.append(labelAnnee, labelClasse);

    const boutonCharger = document.createElement("button");
    boutonCharger.textContent = "Charger la liste";
    boutonCharger.style = "align-self: flex-end";
    form.appendChild(boutonCharger);

    const listeBalance = document.createElement("button");
    listeBalance.textContent = "Liste balances";
    form.appendChild(listeBalance);

    listeBalance.onclick = async e => {
      e.preventDefault();
      // const [enfant1, enfant2] = document.querySelector("main").children;
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      const annee = selectAnnee.value;
      const classe = selectClasse.value;
      document.getElementById("tableau").innerHTML = await this.listeBalances(annee, classe);

      document.getElementById("fieldset").classList.remove("notshow");
    }

    boutonCharger.onclick = async e => {
      e.preventDefault();
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      const annee = selectAnnee.value;
      const classe = selectClasse.value;

      const registres = await this.getRegistres(annee, classe);
      let ligneHeader = "<tr><th>Nom</th><th>Prénom</th><th>Sexe</th><th>Date de naissance</th><th>Date de naissance</th><th>Mère</th></tr>";
      let lignes = ""

      for (let registre of registres) {
        const apprenant = await gestionnaire.get("apprenant", registre.matricule);
        lignes += `<tr><td>${apprenant.nom}</td><td>${apprenant.prenom}</td><td>${apprenant.sexe}</td><td>${apprenant.date_nais}</td><td>${apprenant.lieu_nais}</td><td>${apprenant.mere}</td></tr>`
      }
      const contenu = `
<html>

<head>
    <link rel="stylesheet" href="./src/css/bulletin.css" />
</head>

<body>
    <div class="bulletin">
        <div class="entete">
            <img src="./src/images/logo.png" class="logo" />
            <div class="infos-ecole">
                <h2>École Exemple</h2>
                <p>Année scolaire :${annee}</p>
                <p>Liste de formation de classe : ${classe}</p>
            </div>
        </div>

        <table class="notes">
            <thead>
                ${ligneHeader}
            </thead>
            <tbody>${lignes}
            </tbody>
        </table>

        <div class="signature">La direction</div>
    </div>
</body>

</html>
`;
      const fenetre = ouvrirApercuHTML("Lis de formation de Classe", contenu, "portrait");

      // Attendre que le contenu charge avant impression
      fenetre.onload = () => fenetre.print();

    };
  }

  async listeBalances(annee, classe) {
    const [registres, apprenants, paiements, classes] = await Promise.all([
      gestionnaire.getAll("registre"),
      gestionnaire.getAll("apprenant"),
      gestionnaire.getAll("paiements"),
      gestionnaire.getAll("classes")
    ]);

    const frais = classes.find(c => c.annee_scolaire === annee && c.classe === classe)?.frais_scolaire || 0;

    const eleves = registres
      .filter(r => r.annee_scolaire === annee && r.classe === classe)
      .map(r => {
        const apprenant = apprenants.find(a => a.id === r.matricule);
        const totalPaye = paiements
          .filter(p => p.annee_scolaire === annee && p.matricule === r.matricule)
          .reduce((sum, p) => sum + Number(p.montant), 0);
        const balance = frais - totalPaye;
        return {
          nom: apprenant?.nom || '',
          prenom: apprenant?.prenom || '',
          totalPaye,
          balance
        };
      });

    eleves.sort((a, b) => b.balance - a.balance);
    let html = `<thead>
    <tr class="titre"><th>Classe : </th><th>${classe}</th><th>Frais scolaire : </th><th>${frais.toLocaleString()}  GHT</th></tr>
    <tr><th>Nom</th><th>Prénom</th><th>Avance</th><th>Balance</th></tr>
    </thead><tbody>`;
    for (let e of eleves) {
      html += `<tr> <td>${e.nom}</td><td>${e.prenom}</td>
      <td class="numeric">${e.totalPaye.toLocaleString()} GHT</td>
      <td class="numeric">${e.balance.toLocaleString()} GHT</td>
      </tr>`;
    }
    html += `</tbody>`;

    return html;
  }


}

export class Paiements extends Formulaire {
  async creerPaiement() {
    const form = document.getElementById("formulaire");
    form.classList.add("triple");
    form.innerHTML = "";

    const { label: labelAnnee, select: selectAnnee } = this.creerSelect("annee_scolaire", await this.optionAnnee("annee_scolaire"));
    const { label: labelMatricule, input: inputMatricule } = this.creerInput("matricule");

    form.append(labelAnnee, labelMatricule);

    const boutonCharger = document.createElement("button");
    boutonCharger.textContent = "Ajouter un paiement";
    boutonCharger.style = "align-self: flex-end";
    form.appendChild(boutonCharger);

    const imprimer = document.createElement("button");
    imprimer.textContent = "Imprimer une facture";
    imprimer.style = "align-self: flex-end";
    form.appendChild(imprimer);
    imprimer.onclick = async ev => {
      ev.preventDefault();
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      const html = await this.genererRecuPaiementHTMLDouble(selectAnnee.value, inputMatricule.value);
      const fenetre = ouvrirApercuHTML("Reçu Paiement", html, "landscape");

      fenetre.onload = () => fenetre.print();
    };

    boutonCharger.onclick = async e => {
      e.preventDefault();
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      const annee = selectAnnee.value;
      const matricule = inputMatricule.value;

      window.s = "paiements";
      const form = new Formulaire(window.s);
      const registre = await gestionnaire.get("registre", `${annee}_${matricule}`);
      console.log(registre)
      let solde = await gestionnaire.getSolde(matricule, registre.classe);

      // D'abord créer le formulaire (form.entite sera rempli)
      await form.Creer();

      // Ensuite préremplir les champs dans le DOM directement
      form.entite.forEach(champ => {
        const input = document.getElementById(champ.id);
        if (!input) return;

        if (champ.id === "matricule") input.value = matricule;
        if (champ.id === "annee_scolaire") input.value = registre.annee_scolaire;
        if (champ.id === "montant") input.max = solde;
      });
      afficherTout(window.s, gestionnaire, { matricule: matricule });
    };
  }

  async genererRecuPaiementHTMLDouble(annee, matricule) {
    const registre = await gestionnaire.get("registre", `${annee}_${matricule}`);
    console.log(registre);
    const apprenant = await gestionnaire.get("apprenant", matricule);
    const paiement = await gestionnaire.getDernierPaiement(matricule);
    let solde = await gestionnaire.getSolde(matricule, registre.classe);
    let versementTot = await gestionnaire.getVersementTot(matricule);
    let fraisScol = await gestionnaire.getFraisScolaire(registre.classe);

    const date = new Date(paiement.date).toLocaleDateString("fr-FR");
    const blocRecu = () => `
    <div class="recu">
      <div class="header">
        <img src="./src/images/logo.png" class="logo" />
        <div>
          <strong>École Exemple</strong><br>
          Reçu de Paiement<br>
          ${paiement.annee_scolaire}
        </div>
      </div>
      <div class="date">${date}</div>
      <div class="titre">Paiement des frais scolaires</div>
      <table>
        <tr><th>Matricule</th><td>${paiement.matricule}</td></tr>
        <tr><th>Nom</th><td>${apprenant.nom.toUpperCase()} ${apprenant.prenom}</td></tr>
        <tr><th>Classe</th><td>${registre.classe}</td></tr>
        <tr><th>Frais scolaire</th><td>${fraisScol.frais_scolaire}</td></tr>
        <tr><th>Montant total versé</th><td>${versementTot}</td></tr>
        <tr><th>Montant du versement</th><td>${paiement.montant} GHT</td></tr>
        <tr><th>Reste à payer</th><td>${solde} GHT</td></tr>
        <tr><th>Payé par</th><td>${paiement.par}</td></tr>
      </table>
      <div class="signature">
        _________<br>
        <em>Signature du comptable</em>
      </div>
    </div>
  `;

    return `
  <html>
    <head>
      <link rel="stylesheet" href="./src/css/recu.css" />
    </head>
    <body>
      ${blocRecu()}${blocRecu()}
    </body>
  </html>
`;


  }
}

export class Decision extends Formulaire {
  async creerDecision() {

    const form = document.getElementById("formulaire");
    form.classList.add("triple");
    form.innerHTML = "";

    const { label: labelAnnee, select: selectAnnee } = this.creerSelect("annee_scolaire", await this.optionAnnee("annee_scolaire"));
    const { label: labelClasse, select: selectClasse } = this.creerSelect("classe", await this.optionAnnee("classe"));
   const { label: labelExamen, select: selectExamen } = this.creerSelect("examen", evaluations);

    form.append(labelAnnee, labelClasse, labelExamen);

    const boutonCharger = document.createElement("button");
    boutonCharger.textContent = "Charger les élèves";
    boutonCharger.style = "align-self: flex-end";
    form.appendChild(boutonCharger);
    boutonCharger.onclick = async e => {
      e.preventDefault();
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      const annee = selectAnnee.value;
      const classe = selectClasse.value;
      const examen = selectExamen.value;
      await this.listeDecision(annee, classe, examen);

    }
  }

  async listeDecision(annee, classe, examen) {
    let contenu = ``;

    const registres = await this.getRegistres(annee, classe);
    const cours = (await gestionnaire.getAll("cours")).filter(c => c.annee_scolaire === annee && c.classe === classe);
    //===============================================================
    const palmares = [];
    let lignes = `<h1>Liste de decision</h1><p>Classe : ${classe}</p>`;

    for (let registre of registres) {
      const apprenant = await gestionnaire.get("apprenant", registre.matricule);
      const bulletin = await gestionnaire.get("bulletin", `${annee}_${registre.matricule}_${examen}`);

      if (!bulletin?.notes) continue;

      let total = 0;
      let maxTotal = 0;

      for (let c of cours) {
        const note = parseFloat(bulletin.notes[c.symbole] || 0);
        total += note;
        maxTotal += parseFloat(c.maximum);
      }

      const moyenne = (total / maxTotal) * 10;
      let mention = "";

      if (moyenne >= 8) mention = "Supper";
      else if (moyenne >= 7) mention = "Bien";
      else if (moyenne >= 6) mention = "Assez Bien";
      else if (moyenne >= 5) mention = "Passable";
      else mention = "Echec";

      palmares.push({
        nom: apprenant.nom,
        prenom: apprenant.prenom,
        moyenne: moyenne.toFixed(2),
        mention
      });
      palmares.sort((a, b) => b.moyenne - a.moyenne);

    }
    for (let eleve of palmares) {
      lignes += `<tr>
        <td>${eleve.nom}</td>
        <td>${eleve.prenom}</td>
        <td>${eleve.moyenne}</td>
        <td>${eleve.mention}</td>
      </tr>`;
    }

    contenu += `
    <html>

    <head>
        <link rel="stylesheet" href="./src/css/bulletin.css" />
    </head>

    <body>
        <div class="bulletin">
            <div class="entete">
                <img src="./src/images/logo.png" class="logo" />
                <div class="infos-ecole">
                    <h2>École Exemple</h2>
                    <p>Année scolaire :${annee}</p>
                    <p>Bulletin : ${examen}</p>
                </div>
            </div>
            

            <table class="notes">
       <thead>
          <tr><th>Nom</th><th>Prénom</th><th>Moyenne</th><th>Mention</th></tr>
        </thead>
        <tbody>${lignes}
        </tbody>
            </table>

            <div class="signature">La direction</div>
        </div>
    </body>

    </html>
    `;
    const fenetre = ouvrirApercuHTML("Bulletins Classe", contenu, "portrait");

    // Attendre que le contenu charge avant impression
    fenetre.onload = () => fenetre.print();


  }

}

export class Bulletins extends Formulaire {
  async creerBulletin() {
    const form = document.getElementById("formulaire");
    form.classList.add("triple");
    form.innerHTML = "";

    const { label: labelAnnee, select: selectAnnee } = this.creerSelect("annee_scolaire", await this.optionAnnee("annee_scolaire"));
    const { label: labelClasse, select: selectClasse } = this.creerSelect("classe", await this.optionAnnee("classe"));
   const { label: labelExamen, select: selectExamen } = this.creerSelect("examen", evaluations);

    form.append(labelAnnee, labelClasse, labelExamen);

    const boutonCharger = document.createElement("button");
    boutonCharger.textContent = "Afficher les bulletins";
    boutonCharger.style = "align-self: flex-end";
    form.appendChild(boutonCharger);

    boutonCharger.onclick = async e => {
      e.preventDefault();
      if (selectAnnee.value == "" || selectAnnee.value == "") return;
      const annee = selectAnnee.value;
      const classe = selectClasse.value;
      const examen = selectExamen.value;
      await this.apercuBulletinsClasse(annee, classe, examen);

    };
  }

  async apercuBulletinsClasse(annee, classe, examen) {

    let contenu = "";
    const registres = await this.getRegistres(annee, classe);
    const cours = (await gestionnaire.getAll("cours")).filter(c => c.annee_scolaire === annee && c.classe === classe);

    for (let registre of registres) {
      const apprenant = await gestionnaire.get("apprenant", registre.matricule);
      const bulletin = await gestionnaire.get("bulletin", `${annee}_${registre.matricule}_${examen}`);
      console.log(apprenant, bulletin);
      if (!bulletin?.notes) continue;
      const notes = bulletin?.notes;

      let lignes = "";
      let total = 0;
      let maximum = 0;

      for (let c of cours) {
        const note = parseFloat(notes?.[c.symbole] ?? 0);
        total += note;
        maximum += parseFloat(c.maximum);
        lignes += `<tr><td>${c.appellation}</td><td>${c.maximum}</td><td>${note}</td></tr>`;
      }

      const moyenne = (total / maximum * 10).toFixed(2);
      const mention = moyenne >= 8.5 ? "Très bien" :
        moyenne >= 7 ? "Bien" :
          moyenne >= 6 ? "Passable" :
            moyenne >= 5 ? "Insuffisant" : "Échoué";

      contenu += `
    <html>

    <head>
        <link rel="stylesheet" href="./src/css/bulletin.css" />
    </head>

    <body>
        <div class="bulletin">
            <div class="entete">
                <img src="./src/images/logo.png" class="logo" />
                <div class="infos-ecole">
                    <h2>École Exemple</h2>
                    <p>Année scolaire :${annee}</p>
                    <p>Bulletin : ${examen}</p>
                </div>
            </div>
            
      <p><strong>Bulletin de :</strong>${apprenant.nom} ${apprenant.prenom}</p>

            <table class="notes">
                <thead>
                    <tr><th>Matière</th><th>Maximum</th><th>Note</th></tr>
                </thead>
            <tbody>${lignes}
              <tr class="total"><td>Total</td><td><strong>${maximum}</strong></td><td><strong>${total}</strong></td></tr>
              <tr><td>Moyenne</td><td>/10</td><td><strong>${moyenne}</strong></td></tr>
              <tr><td>Mention</td><td colspan="2"><strong>${mention}</strong></td></tr>
            </tbody>
            </table>

            <div class="signature">La direction</div>
        </div>
    </body>

    </html>
    `;

    }

    const fenetre = ouvrirApercuHTML("Bulletins Classe", contenu, "portrait");

    // Attendre que le contenu charge avant impression
    fenetre.onload = () => fenetre.print();
  }

}

export class sommaire extends Formulaire {

  async afficherStatistiques() {

    const form = document.getElementById("formulaire");
    form.classList.add("triple");
    form.innerHTML = "";

    const { label: labelAnnee, select: selectAnnee } = this.creerSelect("annee_scolaire", await this.optionAnnee("annee_scolaire"));

    form.append(labelAnnee);
    if (selectAnnee.value == "") return;
    const annee = selectAnnee.value;

    const afficher = document.createElement("button");
    afficher.textContent = "Afficher";
    afficher.style = "align-self: flex-end";
    form.appendChild(afficher);

    afficher.onclick = async e => {
      e.preventDefault();
      const [enfant1, enfant2] = document.querySelector("main").children;
      form.innerHTML = await this.afficherEffectifParClasse(annee);
      form.classList.remove("triple");
      document.getElementById("frm_entite").innerHTML = `<h3>&#128202; Effectif par classe : ${annee}</h3>`

      enfant2.innerHTML = `
        <article>
      <div id="tableview" class="table-container">
      <table id="tableau">
      ${await this.afficherPaiements(annee)}
        </table>
      </div>
    </article>`
    }

    document.getElementById("fieldset").classList.remove("notshow");
  }

  async afficherEffectifParClasse(anneeEnCours) {
    const registres = (await gestionnaire.getAll("registre"))
      .filter(r => r.annee_scolaire === anneeEnCours);

    const apprenants = await gestionnaire.getAll("apprenant");
    const stats = {};
    let totalGarcons = 0, totalFilles = 0, totalGeneral = 0;

    for (let r of registres) {
      const a = apprenants.find(x => x.id === r.matricule);
      if (!a) continue;

      if (!stats[r.classe]) {
        stats[r.classe] = { Garçons: 0, Filles: 0, Total: 0 };
      }

      if (a.sexe === "M") {
        stats[r.classe].Garçons++;
        totalGarcons++;
      } else if (a.sexe === "F") {
        stats[r.classe].Filles++;
        totalFilles++;
      }

      stats[r.classe].Total++;
      totalGeneral++;
    }

    let html = `
  <table>
    <thead><tr><th>Classe</th><th>Garçons</th><th>Filles</th><th>Total</th></tr></thead>`;

    for (let classe in stats) {
      const { Garçons, Filles, Total } = stats[classe];
      html += `<tr><td>${classe}</td><td>${Garçons}</td><td>${Filles}</td><td>${Total}</td></tr>`;
    }

    html += `<tr style="font-weight: bold;"><td>Total général</td><td>${totalGarcons}</td><td>${totalFilles}</td><td>${totalGeneral}</td></tr>`;
    html += `</table >`;
    return html;
  }


  async afficherPaiements(annee) {
    const paiements = (await gestionnaire.getAll("paiements"))
      .filter(p => p.annee_scolaire === annee);

    const classes = (await gestionnaire.getAll("classes"))
      .filter(c => c.annee_scolaire === annee);

    //   // Calcul budget total
    const budget = classes.reduce((s, c) => s + Number(c.frais_scolaire || 0), 0);

    let total = 0, aujourdhui = 0, ceMois = 0, moisDernier = 0;
    const today = new Date();
    const todayStr = today.toLocaleDateString('sv-SE');
    const moisActuel = todayStr.slice(0, 7);

    // Pour le mois dernier
    const moisPrec = new Date(today.getFullYear(), today.getMonth() - 1, 1)
      .toLocaleDateString('sv-SE').slice(0, 7);

    // Recette mensuelle
    const recettesParMois = {};

    for (let p of paiements) {

      const d = p.date?.slice(0, 10);
      const m = d?.slice(0, 7);
      const montant = Number(p.montant);

      total += montant;
      if (d === todayStr) aujourdhui += montant;
      if (m === moisActuel) ceMois += montant;
      if (m === moisPrec) moisDernier += montant;

      if (!recettesParMois[m]) recettesParMois[m] = 0;
      recettesParMois[m] += montant;
    }
    const balance = (budget - total);
    // Lignes de résumé
    let html = `
    <thead><tr><th colspan="2"><h3>&#128200; Résumé Paiements : ${annee}</h3></th></tr></thead>
    <tr><th>Budget</th><td class="numeric">${budget.toLocaleString()} GHT</td></tr>
    <tr><th>Recette </th><td class="numeric">${total.toLocaleString()} GHT</td></tr>
    <tr><th>Aujourd'hui</th><td class="numeric">${aujourdhui.toLocaleString()} GHT</td></tr>
    <tr><th>Ce mois</th><td class="numeric">${ceMois.toLocaleString()} GHT</td></tr>
    <tr><th>Mois dernier</th><td class="numeric">${moisDernier.toLocaleString()} GHT</td></tr>
    <tr><th>Balance</th><td class="numeric">${balance.toLocaleString()} GHT</td></tr>
  `;

    // Tableau recettes par mois
    html += `<tr><th colspan="2"><h4>Recette mensuelle</h4></th></tr>`;
    for (let mois of Object.keys(recettesParMois).sort()) {
      const montant = recettesParMois[mois];
      const label = new Date(`${mois}-02`).toLocaleString('fr-FR', { month: 'long', year: 'numeric' });
      html += `<tr><td>${label}</td><td class="numeric">${montant.toLocaleString()} GHT</td></tr>`;
    }

    return html;
  }

}


document.getElementById("exporter").onclick = async () => {
gestionnaire.exporterBD('Edutech');
  afficherMessage("✅ Telechargées dans votre dossier download");
};

document.getElementById("importer").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("importFile").click();
});

document.getElementById("importFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) gestionnaire.importerBD(file);
});

async function demarrer() {

  await gestionnaire.init();
  let activeStore;
  window.s = null;
  let onglet;
  document.getElementById("menu").innerHTML = viewMenu();
  let Tabs = document.querySelectorAll('.tablink');
  //importer(apprenants);//un tableau contenant les objets apprenants
  for (let tab of Tabs) {
    // lorsqu'on click sur un onglet
    tab.addEventListener('click', (e) => {
      onglet = (e.target.id).slice(0, -3);
      activeStore = onglet;
      window.s = onglet;
      const form = new Formulaire(onglet);
      form.Creer(gestionnaire);
      afficherTout(activeStore, gestionnaire);
      const thisTab = onglet.split(' ')
        .map(w => w[0].toUpperCase() + w.substring(1).toLowerCase())
        .join(' ');
      document.getElementById("frm_entite").innerHTML = `Formulaire : <i class='active'>${thisTab}</i>`

    });
  }
  
  document.getElementById("tableau").innerHTML=messageInfos;

  // ------------------------------------------------------------------------
if (await estConnecte()) {
  try {
    const { db } = await import("./server.js");
    const sync = new SyncManager(gestionnaire, db);
    await sync.syncTout();
  } catch (e) {
    afficherMessage("❌ Erreur lors du chargement ou de la synchronisation :", e);
  }
} else {
  afficherMessage("🚫 Connexion Internet indisponible !");
}

  //===============exemple===============================

  document.getElementById("home").onclick = async (e) => {
    const stat = new sommaire();
    await stat.afficherStatistiques();
  }

  //================Pour demo==========================
  // document.getElementById("btn_importer_apprenants").onclick = async () => {
  //   for (let data of apprenants_demo) {
  //     await gestionnaire.ajouter("apprenant", data);
  //   }
  //   afficherMessage("25 apprenants de démonstration importés !");
  // };
  
  //====================================================

  document.getElementById("enregistrer").onclick = async (e) => {

    const formulaire = document.getElementById("formulaire");
    const champs = formulaire.querySelectorAll("input, select, textarea");

    for (let champ of champs) {
      if (!champ.reportValidity()) return; // Stoppe si un champ est invalide
    }

    const entite = new Formulaire(window.s);
    const data = entite.Lire();

    if (e.target.textContent == "Modifier") {
      await gestionnaire.modifier(window.s, data);
    } else {
      if (window.s == "registre") {
        try {
          await gestionnaire.controlEffectif(data.annee_scolaire);
          await gestionnaire.ajouter("registre", data);
          afficherMessage("Ajouté avec succès !");
        } catch (e) {
          afficherMessage(e.message);
        }

      } else {
        await gestionnaire.ajouter(window.s, data);
      }
    }
    document.getElementById("formulaire").reset();
    if (window.s == "registre") {
      afficherTout(window.s, gestionnaire, { matricule: data.matricule });
    } else {
      afficherTout(window.s, gestionnaire);
    }

  };


  document.getElementById("recherche").addEventListener("input", e => {
    afficherTout(activeStore, gestionnaire, e.target.value);
  });

  document.getElementById("btn-notes-classe").addEventListener("click", async () => {
    const form = new Formulaire("bulletin");
    const palmares = new Palmares();
    await palmares.creerPalmares(form);
    document.getElementById("fieldset").classList.remove('notshow');
    document.getElementById("enregistrer").classList.add('notshow');
    document.getElementById("frm_entite").innerHTML = "Formulaire : <i class='active'>Palmares</i>"
    document.getElementById("tableau").innerHTML = ""
  });

  document.getElementById("btn-effectif-classe").addEventListener("click", async () => {
    const form = new Formulaire("bulletin");
    const effectif = new Effectif();
    await effectif.creerListe(form);
    document.getElementById("fieldset").classList.remove('notshow');
    document.getElementById("enregistrer").classList.add('notshow');
    document.getElementById("frm_entite").innerHTML = "Formulaire : <i class='active'>Effectif</i>"
    document.getElementById("tableau").innerHTML = ""

  });

  document.getElementById("btn-bulletin-classe").addEventListener("click", async () => {
    const form = new Formulaire("bulletin");
    const bulletin = new Bulletins();
    await bulletin.creerBulletin(form);
    document.getElementById("fieldset").classList.remove('notshow');
    document.getElementById("enregistrer").classList.add('notshow');
    document.getElementById("frm_entite").innerHTML = "Formulaire : <i class='active'>Bulletin</i>"
    document.getElementById("tableau").innerHTML = ""

  });

  document.getElementById("btn-decision-classe").addEventListener("click", async () => {
    const form = new Formulaire("bulletin");
    const decision = new Decision();
    await decision.creerDecision(form);
    document.getElementById("fieldset").classList.remove('notshow');
    document.getElementById("enregistrer").classList.add('notshow');
    document.getElementById("frm_entite").innerHTML = "Formulaire : <i class='active'>Decision</i>"
    document.getElementById("tableau").innerHTML = ""

  });

  document.getElementById("btn-paiements").onclick = async () => {
    const form = new Formulaire("paiements");
    const palmares = new Paiements();
    await palmares.creerPaiement(form);
    document.getElementById("fieldset").classList.remove('notshow');
    document.getElementById("enregistrer").classList.add('notshow');
    document.getElementById("frm_entite").innerHTML = "Formulaire : <i class='active'>Paiements</i>"
    document.getElementById("tableau").innerHTML = ""

  };


}

function viewMenu() {
  let viewMenu = "";
  for (const menu in config) {
    if (menu != "registre" && menu != "paiements" && menu != "bulletin")
      viewMenu += `<a href="#" id="${menu}Tab" class="tablink">${menu}</a>`;
  }

  viewMenu += ``;
  return viewMenu;

}

async function estConnecte() {
  try {
    const online = window.navigator.onLine;
    if (!online) return false;

    // Requête GET simple sur une URL autorisée (évite HEAD)
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "GET",
      cache: "no-store"
    });
    return response.ok;
  } catch (e) {
    return false;
  }
}

window.onload = demarrer;
