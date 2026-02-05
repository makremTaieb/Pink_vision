import streamlit as st
import requests
import json
import base64
from PIL import Image
import io

# Configuration de la page
st.set_page_config(
    page_title="Mammoscan AI - Diagnostic Multimodal",
    page_icon="🩺",
    layout="wide",
    initial_sidebar_state="expanded"
)

# URL de l'API FastAPI
API_URL = "http://localhost:8001/v1/predict"

# CSS Personnalisé - Thème Premium Rose & Design Moderne
st.markdown("""
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
    
    html, body, [class*="css"] {
        font-family: 'Plus Jakarta Sans', sans-serif;
    }
    
    /* Arrière-plan Premium avec Dégradé Dynamique */
    .stApp {
        background: radial-gradient(circle at top left, #fff1f2 0%, #ffe4e6 50%, #fecdd3 100%);
        background-attachment: fixed;
    }

    /* Effet de décoration d'arrière-plan */
    .stApp::before {
        content: "";
        position: fixed;
        top: -10%;
        right: -10%;
        width: 40%;
        height: 40%;
        background: radial-gradient(circle, rgba(219, 39, 119, 0.08) 0%, transparent 70%);
        z-index: -1;
        pointer-events: none;
    }

    /* Titres avec Style Moderne */
    .main-header {
        font-size: 3.5rem;
        font-weight: 800;
        background: linear-gradient(135deg, #831843 0%, #db2777 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0.5rem;
        letter-spacing: -0.03em;
    }
    
    .sub-header {
        font-size: 1.25rem;
        color: #9f1239;
        margin-bottom: 3rem;
        font-weight: 500;
        opacity: 0.9;
    }

    /* Cartes Glassmorphism Haut de Gamme */
    .glass-card {
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border-radius: 1.5rem;
        padding: 2.5rem;
        border: 1px solid rgba(255, 255, 255, 0.6);
        box-shadow: 0 20px 40px -10px rgba(159, 18, 57, 0.1);
        margin-bottom: 2rem;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    
    .glass-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 30px 60px -12px rgba(159, 18, 57, 0.15);
        background: rgba(255, 255, 255, 0.95);
    }

    /* Onglets de Navigation */
    .stTabs [data-baseweb="tab-list"] {
        background-color: rgba(255, 255, 255, 0.5);
        backdrop-filter: blur(5px);
        border-radius: 1rem;
        padding: 8px;
        gap: 10px;
    }
    
    .stTabs [data-baseweb="tab-list"] button {
        border-radius: 0.75rem;
        padding: 12px 24px;
        color: #be185d;
        font-weight: 600;
        transition: all 0.3s;
    }
    
    .stTabs [data-baseweb="tab-list"] button[aria-selected="true"] {
        background: linear-gradient(135deg, #db2777 0%, #be185d 100%) !important;
        color: white !important;
        box-shadow: 0 8px 15px rgba(219, 39, 119, 0.25);
    }

    /* Textes et Inputs */
    .stMarkdown, p, label {
        color: #4c0519 !important;
    }
    
    [data-testid="stWidgetLabel"] p {
        font-weight: 700 !important;
        color: #831843 !important;
        font-size: 1.05rem !important;
    }

    /* Bouton CTA Ultra-Premium */
    .stButton>button {
        background: linear-gradient(135deg, #db2777 0%, #9f1239 100%) !important;
        color: white !important;
        border: none !important;
        padding: 1rem 2.5rem !important;
        border-radius: 1.25rem !important;
        font-weight: 800 !important;
        font-size: 1.1rem !important;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        transition: all 0.4s !important;
        box-shadow: 0 10px 25px rgba(219, 39, 119, 0.3) !important;
    }
    
    .stButton>button:hover {
        transform: translateY(-4px) scale(1.02);
        box-shadow: 0 15px 35px rgba(159, 18, 57, 0.45) !important;
        filter: brightness(1.1);
    }

    /* Feedback de Résultats */
    .result-card {
        padding: 3rem;
        border-radius: 2rem;
        text-align: center;
        margin-top: 2.5rem;
        box-shadow: 0 15px 45px rgba(0,0,0,0.12);
        animation: slideUp 0.6s cubic-bezier(0.23, 1, 0.32, 1);
    }
    
    .benign {
        background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
        border: 3px solid #22c55e;
        color: #064e3b;
    }
    
    .malignant {
        background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
        border: 3px solid #ef4444;
        color: #7f1d1d;
    }
    
    .metric-box {
        background: rgba(255, 255, 255, 0.7);
        padding: 2rem;
        border-radius: 1.25rem;
        text-align: center;
        border: 1px solid rgba(251, 113, 133, 0.3);
        box-shadow: 0 8px 20px rgba(0,0,0,0.03);
    }
    
    .metric-box h3 {
        font-size: 2.8rem !important;
        color: #db2777 !important;
        margin: 0.5rem 0 !important;
    }

    /* Animations de Qualité */
    @keyframes slideUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-in {
        animation: slideUp 0.5s ease-out forwards;
    }
    </style>
""", unsafe_allow_html=True)

# Sidebar avec infos
with st.sidebar:
    st.image("https://cdn-icons-png.flaticon.com/512/2864/2864350.png", width=80)
    st.title("MammoScan AI")
    st.info("Système expert multimodal combinant l'analyse d'images par Deep Learning et les données cliniques pour un dépistage précis du cancer du sein.")
    
    st.divider()
    
    # Intégration du Chatbot Assistant dans l'application prédictive
    st.subheader("💬 Assistant AI PinkVision")
    with st.expander("Ouvrir l'assistant", expanded=False):
        st.markdown('<div style="font-size: 0.8rem; color: #64748b; margin-bottom: 10px;">Posez vos questions sur le diagnostic ou le protocole.</div>', unsafe_allow_html=True)
        
        if "chat_history" not in st.session_state:
            st.session_state.chat_history = []

        # Affichage de l'historique simplifié
        for msg in st.session_state.chat_history:
            role = "USER" if msg["is_user"] else "BOT"
            color = "#be185d" if msg["is_user"] else "#475569"
            st.markdown(f"**{role}:** {msg['text']}")

        user_input = st.text_input("Votre question...", key="chat_input")
        if st.button("Envoyer", key="send_chat"):
            if user_input:
                st.session_state.chat_history.append({"text": user_input, "is_user": True})
                try:
                    chat_response = requests.post("http://localhost:8000/chat", json={"message": user_input})
                    if chat_response.status_code == 200:
                        ans = chat_response.json().get("answer", "Pas de réponse.")
                        st.session_state.chat_history.append({"text": ans, "is_user": False})
                    else:
                        st.error("L'assistant est indisponible.")
                except Exception as e:
                    st.error("Erreur de connexion à l'assistant.")
                st.rerun()

    st.divider()
    st.caption("Version du modèle: v1.0.0")
    st.caption("Développé par Antigravity Medical")

# Main Content
st.markdown('<h1 class="main-header">🩺 Diagnostic Prédictif Multimodal</h1>', unsafe_allow_html=True)
st.markdown('<p class="sub-header">Analyse combinée Images Mammographiques + Données Tabulaires (t0 à t3)</p>', unsafe_allow_html=True)

col_left, col_right = st.columns([1, 1], gap="large")

with col_left:
    st.markdown('<div class="glass-card">', unsafe_allow_html=True)
    st.subheader("📷 Imagerie Mammographique")
    uploaded_file = st.file_uploader("", type=["png", "jpg", "jpeg"])
    
    if uploaded_file:
        image = Image.open(uploaded_file)
        st.image(image, caption="Image téléchargée", use_container_width=True)
    else:
        st.info("Veuillez charger une mammographie au format PNG ou JPG.")
    st.markdown('</div>', unsafe_allow_html=True)

with col_right:
    st.markdown('<div class="glass-card">', unsafe_allow_html=True)
    st.subheader("📊 Données Cliniques & Suivi")
    
    tab_gen, tab_t0, tab_t1, tab_t2, tab_t3 = st.tabs(["Général", "t0 (Base)", "t1", "t2", "t3"])
    
    with tab_gen:
        age = st.number_input("Âge de la patiente", 20, 100, 61)
        st.info("Les paramètres suivants sont suivis sur 4 points temporels.")

    def render_t_inputs(suffix):
        c1, c2 = st.columns(2)
        with c1:
            size = st.number_input(f"Taille tumeur {suffix} (mm)", value=20.0, step=0.1, key=f"size_{suffix}")
            density = st.number_input(f"Densité tumeur {suffix}", value=0.75, step=0.01, key=f"dens_{suffix}")
            ki67 = st.number_input(f"Ki67 {suffix} (%)", value=30, key=f"ki_{suffix}")
        with c2:
            ca15 = st.number_input(f"CA15-3 {suffix}", value=25, key=f"ca_{suffix}")
            pain = st.slider(f"Score douleur {suffix}", 0, 10, 2, key=f"pain_{suffix}")
            stage = st.selectbox(f"Stade {suffix}", ["I", "II", "III"], key=f"stage_{suffix}")
            treat = st.selectbox(f"Traitement {suffix}", ["none", "radiotherapy", "chemotherapy"], key=f"treat_{suffix}")
        return {
            f"tumor_size_{suffix}": size,
            f"tumor_density_{suffix}": density,
            f"ki67_{suffix}": ki67,
            f"ca15_3_{suffix}": ca15,
            f"pain_score_{suffix}": pain,
            f"stage_{suffix}": stage,
            f"treatment_{suffix}": treat
        }

    with tab_t0: f0 = render_t_inputs("t0")
    with tab_t1: f1 = render_t_inputs("t1")
    with tab_t2: f2 = render_t_inputs("t2")
    with tab_t3: f3 = render_t_inputs("t3")
    
    st.markdown('</div>', unsafe_allow_html=True)

# Prediction Logic
features = {"age": age, **f0, **f1, **f2, **f3}

st.divider()

if st.button("🚀 LANCER L'ANALYSE PRÉDICTIVE"):
    if not uploaded_file:
        st.warning("⚠️ Veuillez d'abord charger une image mammographique.")
    else:
        with st.spinner("Fusion des données et analyse par l'IA..."):
            try:
                files = {"file": (uploaded_file.name, uploaded_file.getvalue(), uploaded_file.type)}
                response = requests.post(API_URL, files=files, data={"features_json": json.dumps(features)})
                
                if response.status_code == 200:
                    res = response.json()
                    label = res["label"]
                    prob = res["probability"]
                    p_img = res["p_image"]
                    p_tab = res["p_tabular"]
                    
                    status_class = "malignant" if label == "MALIGNANT" else "benign"
                    status_text = "⚠️ MALIGNE" if label == "MALIGNANT" else "✅ BÉNIGNE"
                    
                    st.markdown(f"""
                        <div class="result-card {status_class} animate-in">
                            <h2 style="margin:0;">DIAGNOSTIC : {status_text}</h2>
                            <p style="font-size: 1.5rem; margin: 0.5rem 0;">Confiance globale : {prob*100:.2f}%</p>
                        </div>
                    """, unsafe_allow_html=True)
                    
                    col_m1, col_m2 = st.columns(2)
                    with col_m1:
                        st.markdown(f"""
                            <div class="metric-box">
                                <p style="color: #9f1239; margin: 0;">Analyse Image</p>
                                <h3 style="margin: 0; color: #fb7185;">{p_img*100:.1f}%</h3>
                                <p style="font-size: 0.8rem; color: #64748b;">Probabilité maligne</p>
                            </div>
                        """, unsafe_allow_html=True)
                    with col_m2:
                        st.markdown(f"""
                            <div class="metric-box">
                                <p style="color: #9f1239; margin: 0;">Analyse Clinique</p>
                                <h3 style="margin: 0; color: #f43f5e;">{p_tab*100:.1f}%</h3>
                                <p style="font-size: 0.8rem; color: #64748b;">Probabilité maligne</p>
                            </div>
                        """, unsafe_allow_html=True)
                        
                else:
                    st.error(f"Erreur Serveur: {response.text}")
            except Exception as e:
                st.error(f"Échec de la connexion à l'API: {e}")

st.markdown("""
<div style="text-align: center; margin-top: 3rem; color: #475569; font-size: 0.8rem;">
    Note : Ce diagnostic est une aide à la décision clinique fournie par une IA et doit être validé par un radiologue certifié.
</div>
""", unsafe_allow_html=True)
