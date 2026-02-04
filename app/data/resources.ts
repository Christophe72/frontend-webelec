export type ResourceKey =
    | "utilisateurs"
    | "societes"
    | "clients"
    | "chantiers"
    | "interventions"
    | "devis"
    | "factures"
    | "produits"
    | "produitsAvances"
    | "pieces";

export type FieldDefinition = {
    key: string;
    label: string;
    placeholder?: string;
    type?: string;
};

export type ResourceDefinition = {
    key: ResourceKey;
    title: string;
    description: string;
    fields: FieldDefinition[];
    badgeKey?: string;
};

export type ResourceItem = Record<string, string | number> & { id: number };

export const resources: ResourceDefinition[] = [
    {
        key: "utilisateurs",
        title: "Utilisateurs",
        description: "Équipe interne et rôles.",
        fields: [
            { key: "nom", label: "Nom", placeholder: "Dupont" },
            { key: "prenom", label: "Prénom", placeholder: "Jean" },
            { key: "email", label: "Email", type: "email" },
            { key: "role", label: "Rôle", placeholder: "ADMIN" },
        ],
        badgeKey: "role",
    },
    {
        key: "societes",
        title: "Sociétés",
        description: "Informations légales et contact.",
        fields: [
            { key: "nom", label: "Nom", placeholder: "Électricité Martin" },
            { key: "ville", label: "Ville", placeholder: "Bruxelles" },
            { key: "tva", label: "TVA", placeholder: "BE0123456789" },
        ],
    },
    {
        key: "clients",
        title: "Clients",
        description: "Carnet d’adresses clients.",
        fields: [
            { key: "nom", label: "Nom", placeholder: "Construction SA" },
            { key: "email", label: "Email", type: "email" },
            { key: "telephone", label: "Téléphone", placeholder: "+32..." },
        ],
    },
    {
        key: "chantiers",
        title: "Chantiers",
        description: "Projets et sites actifs.",
        fields: [
            { key: "nom", label: "Nom", placeholder: "Rénovation Léopold" },
            { key: "adresse", label: "Adresse", placeholder: "Boulevard..." },
            { key: "client", label: "Client", placeholder: "Construction SA" },
        ],
    },
    {
        key: "interventions",
        title: "Interventions",
        description: "Planification des tâches terrain.",
        fields: [
            { key: "titre", label: "Titre", placeholder: "Tableau principal" },
            { key: "date", label: "Date", type: "date" },
            { key: "technicien", label: "Technicien", placeholder: "Camille" },
        ],
    },
    {
        key: "devis",
        title: "Devis",
        description: "Préparation et suivi des devis.",
        fields: [
            { key: "numero", label: "Numéro", placeholder: "DEV-2026-001" },
            { key: "statut", label: "Statut", placeholder: "EN_ATTENTE" },
            { key: "montant", label: "Montant TTC", placeholder: "3025" },
        ],
        badgeKey: "statut",
    },
    {
        key: "factures",
        title: "Factures",
        description: "Émission et suivi des factures.",
        fields: [
            { key: "numero", label: "Numéro", placeholder: "FACT-2026-001" },
            { key: "statut", label: "Statut", placeholder: "EMISE" },
            { key: "montant", label: "Montant TTC", placeholder: "3025" },
        ],
        badgeKey: "statut",
    },
    {
        key: "produits",
        title: "Produits",
        description: "Catalogue standard.",
        fields: [
            { key: "reference", label: "Référence", placeholder: "DISJ-40A" },
            { key: "nom", label: "Nom", placeholder: "Disjoncteur 40A" },
            { key: "prix", label: "Prix", placeholder: "125" },
        ],
    },
    {
        key: "produitsAvances",
        title: "Produits avancés",
        description: "Marge et fournisseurs.",
        fields: [
            { key: "reference", label: "Référence", placeholder: "CABLE-3G2.5" },
            { key: "nom", label: "Nom", placeholder: "Câble 3G2.5" },
            { key: "prixVente", label: "Prix vente", placeholder: "4.80" },
        ],
    },
    {
        key: "pieces",
        title: "Pièces justificatives",
        description: "Photos, PDF, signatures.",
        fields: [
            { key: "fichier", label: "Fichier", placeholder: "photo_tableau.jpg" },
            { key: "type", label: "Type", placeholder: "PHOTO" },
            { key: "taille", label: "Taille (ko)", placeholder: "2048" },
        ],
    },
];

export const resourceMap = resources.reduce(
    (acc, resource) => ({ ...acc, [resource.key]: resource }),
    {} as Record<ResourceKey, ResourceDefinition>
);

export const resourceRoutes: Record<ResourceKey, string> = {
    utilisateurs: "utilisateurs",
    societes: "societes",
    clients: "clients",
    chantiers: "chantiers",
    interventions: "interventions",
    devis: "devis",
    factures: "factures",
    produits: "produits",
    produitsAvances: "produits-avances",
    pieces: "pieces",
};

export const initialData: Record<ResourceKey, ResourceItem[]> = {
    utilisateurs: [
        {
            id: 1,
            nom: "Dupont",
            prenom: "Jean",
            email: "user@example.com",
            role: "ADMIN",
        },
        {
            id: 2,
            nom: "Martin",
            prenom: "Camille",
            email: "camille@webelec.be",
            role: "USER",
        },
    ],
    societes: [
        { id: 1, nom: "Électricité Martin SARL", ville: "Bruxelles", tva: "BE0123" },
        { id: 2, nom: "WeBelec Pro", ville: "Liège", tva: "BE0456" },
    ],
    clients: [
        {
            id: 1,
            nom: "Construction SA",
            email: "contact@construction-sa.be",
            telephone: "+32 2 987 65 43",
        },
        {
            id: 2,
            nom: "Immo Plus",
            email: "info@immoplus.be",
            telephone: "+32 4 123 45 67",
        },
    ],
    chantiers: [
        {
            id: 1,
            nom: "Rénovation Léopold",
            adresse: "Boulevard Léopold II",
            client: "Construction SA",
        },
        {
            id: 2,
            nom: "Résidence Bellevue",
            adresse: "Rue des Lilas 10",
            client: "Immo Plus",
        },
    ],
    interventions: [
        {
            id: 1,
            titre: "Tableau principal",
            date: "2026-02-15",
            technicien: "Camille",
        },
        {
            id: 2,
            titre: "Pose luminaires",
            date: "2026-02-17",
            technicien: "Rachid",
        },
    ],
    devis: [
        {
            id: 1,
            numero: "DEV-2026-001",
            statut: "EN_ATTENTE",
            montant: 3025,
        },
        {
            id: 2,
            numero: "DEV-2026-002",
            statut: "ACCEPTE",
            montant: 1850,
        },
    ],
    factures: [
        {
            id: 1,
            numero: "FACT-2026-001",
            statut: "EMISE",
            montant: 3025,
        },
        {
            id: 2,
            numero: "FACT-2026-002",
            statut: "PAYEE",
            montant: 1850,
        },
    ],
    produits: [
        { id: 1, reference: "DISJ-40A", nom: "Disjoncteur 40A", prix: 125 },
        { id: 2, reference: "CABLE-3G2.5", nom: "Câble 3G2.5", prix: 4.8 },
    ],
    produitsAvances: [
        {
            id: 1,
            reference: "CABLE-3G2.5",
            nom: "Câble 3G2.5",
            prixVente: 4.8,
        },
        {
            id: 2,
            reference: "TABLEAU-4R",
            nom: "Tableau 4 rangées",
            prixVente: 850,
        },
    ],
    pieces: [
        { id: 1, fichier: "photo_tableau.jpg", type: "PHOTO", taille: 2048 },
        { id: 2, fichier: "devis_001.pdf", type: "PDF", taille: 512 },
    ],
};

export const initialForms: Record<ResourceKey, Record<string, string>> = {
    utilisateurs: {
        nom: "Dupont",
        prenom: "Jean",
        email: "user@example.com",
        role: "USER",
    },
    societes: {
        nom: "Électricité Martin SARL",
        ville: "Bruxelles",
        tva: "BE0123456789",
    },
    clients: {
        nom: "Construction SA",
        email: "contact@construction-sa.be",
        telephone: "+32 2 987 65 43",
    },
    chantiers: {
        nom: "Rénovation Léopold",
        adresse: "Boulevard Léopold II",
        client: "Construction SA",
    },
    interventions: {
        titre: "Tableau principal",
        date: "2026-02-15",
        technicien: "Camille",
    },
    devis: {
        numero: "DEV-2026-003",
        statut: "EN_ATTENTE",
        montant: "2500",
    },
    factures: {
        numero: "FACT-2026-003",
        statut: "EMISE",
        montant: "2500",
    },
    produits: {
        reference: "DISJ-63A",
        nom: "Disjoncteur 63A",
        prix: "140",
    },
    produitsAvances: {
        reference: "CABLE-5G2.5",
        nom: "Câble 5G2.5",
        prixVente: "6.2",
    },
    pieces: {
        fichier: "signature_client.png",
        type: "SIGNATURE",
        taille: "320",
    },
};
