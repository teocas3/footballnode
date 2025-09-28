# ⚽ Football Portal - E-commerce Interattivo

Un portale di vendita interattivo dedicato al calcio, sviluppato con Node.js e React. Il sito permette di acquistare maglie ufficiali, scarpe da calcio e accessori delle squadre più famose.

## 🚀 Caratteristiche

### Frontend (React)
- **Design Moderno**: UI responsive con gradients e animazioni
- **Catalogo Prodotti**: Visualizzazione prodotti con filtri per categoria, squadra e ricerca
- **Autenticazione**: Sistema di login/registrazione utenti
- **Carrello**: Gestione carrello con calcolo totali e spedizione
- **Checkout**: Processo di acquisto completo con form di pagamento
- **Responsive**: Ottimizzato per desktop e mobile

### Backend (Node.js + Express)
- **API RESTful**: Endpoints per prodotti, utenti, carrello e ordini
- **Database Mock**: Simulazione database in memoria
- **Autenticazione**: Sistema di registrazione e login
- **Gestione Carrello**: CRUD operations per il carrello utente
- **Elaborazione Ordini**: Sistema di checkout e conferma ordini

## 📦 Prodotti Disponibili

### Categorie
- **👕 Maglie**: Maglie ufficiali delle squadre (AC Milan, Juventus, Inter Milano)
- **👟 Scarpe**: Scarpe da calcio professionali (Nike, Adidas)
- **⚽ Accessori**: Palloni, sciarpe, guanti da portiere

### Squadre Supportate
- AC Milan
- Juventus FC
- Inter Milano

## 🛠️ Installazione e Setup

### Prerequisiti
- Node.js (versione 14 o superiore)
- npm o yarn

### Installazione Backend
```bash
# Clona il repository e vai nella directory
cd "/Users/matteo/Documents/esame gal/node"

# Installa le dipendenze del backend
npm install

# Avvia il server di sviluppo
npm run dev
```

### Installazione Frontend
```bash
# Vai nella directory client
cd client

# Installa le dipendenze del frontend
npm install

# Avvia l'app React
npm start
```

### Avvio Completo
```bash
# Dalla directory root, avvia sia backend che frontend
npm run dev:full
```

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api

## 📱 Funzionalità Principali

### 1. Homepage
- Hero section con call-to-action
- Categorie principali
- Prodotti in evidenza
- Sezione vantaggi (spedizione gratuita, prodotti ufficiali, reso facile)

### 2. Catalogo Prodotti
- Griglia prodotti responsive
- Filtri per categoria, squadra e ricerca testuale
- Paginazione e ordinamento
- Indicatori di disponibilità

### 3. Dettaglio Prodotto
- Immagini prodotto
- Informazioni dettagliate
- Selezione taglia e quantità
- Aggiunta al carrello
- Breadcrumb navigation

### 4. Autenticazione
- Registrazione nuovi utenti
- Login con validazione
- Account demo disponibile
- Gestione sessione con localStorage

### 5. Carrello
- Visualizzazione prodotti aggiunti
- Modifica quantità e rimozione
- Calcolo totali con spedizione
- Indicatore spedizione gratuita (>€50)

### 6. Checkout
- Form informazioni spedizione
- Form pagamento (simulato)
- Riepilogo ordine
- Conferma e elaborazione ordine

## 🔧 API Endpoints

### Prodotti
- `GET /api/products` - Lista prodotti con filtri
- `GET /api/products/:id` - Dettaglio prodotto
- `GET /api/categories` - Lista categorie
- `GET /api/teams` - Lista squadre

### Autenticazione
- `POST /api/auth/register` - Registrazione utente
- `POST /api/auth/login` - Login utente

### Carrello
- `GET /api/cart/:userId` - Carrello utente
- `POST /api/cart` - Aggiungi al carrello
- `DELETE /api/cart/:id` - Rimuovi dal carrello

### Ordini
- `POST /api/orders` - Crea nuovo ordine

## 🎨 Design e UX

### Colori
- Primario: Gradiente blu-viola (#667eea → #764ba2)
- Successo: Verde (#48bb78)
- Pericolo: Rosso (#f56565)
- Neutro: Grigi (#f8fafc, #e2e8f0, #4a5568)

### Tipografia
- Font: Inter (Google Fonts)
- Pesi: 300, 400, 500, 600, 700

### Componenti
- Cards con hover effects
- Bottoni con gradients e animazioni
- Form inputs con focus states
- Loading spinners
- Responsive grid system

## 🧪 Account Demo

Per testare il sito senza registrarsi:

**Email**: demo@footballportal.com  
**Password**: demo123

**Carta Demo per Checkout**:  
**Numero**: 1234 5678 9012 3456  
**Scadenza**: 12/25  
**CVV**: 123

## 📱 Responsive Design

Il sito è completamente responsive e ottimizzato per:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🔒 Sicurezza

- Validazione input lato client e server
- Sanitizzazione dati
- Gestione errori appropriata
- Headers di sicurezza CORS

## 🚀 Deployment

Il progetto è pronto per il deployment su piattaforme come:
- Heroku
- Netlify (frontend)
- Vercel
- Railway

### Variabili d'Ambiente
Crea un file `.env` nella root:
```
PORT=5000
NODE_ENV=production
```

## 🤝 Contributi

Il progetto è aperto a contributi. Per contribuire:
1. Fai fork del repository
2. Crea un branch per la feature
3. Commit le modifiche
4. Apri una Pull Request

## 📄 Licenza

MIT License - vedi file LICENSE per dettagli.

## 👨‍💻 Sviluppatore

Sviluppato da Matteo per l'esame GAL.

---

**Buon shopping nel Football Portal! ⚽🛒**
