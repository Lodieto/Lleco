# Brainstorm Design — Site Lleco

---

<response>
<text>

## Idée 1 : "Dark Constellation" — Néo-brutalisme spatial

### Design Movement
Fusion entre le néo-brutalisme (formes brutes, contrastes forts) et l'esthétique spatiale/constellation. Un univers sombre où les éléments flottent comme des nœuds dans un réseau neuronal, avec des lignes de connexion subtiles entre les sections.

### Core Principles
1. **Contraste radical** — Fond quasi-noir avec des éclats de couleur très ciblés, comme des étoiles dans l'espace
2. **Grilles cassées** — Les cartes et blocs ne s'alignent pas parfaitement, créant un dynamisme visuel qui casse la monotonie
3. **Densité maîtrisée** — Beaucoup d'espace négatif autour de blocs denses d'information
4. **Lignes de connexion** — Des traits fins SVG relient visuellement les sections entre elles, évoquant un réseau

### Color Philosophy
Le fond #0a0f1c est l'espace infini. Les 3 accents (turquoise, vert, orange) sont des étoiles — rares, précieuses, toujours intentionnelles. Jamais de gradient entre les accents : chacun vit dans son propre espace. Le blanc cassé #e8edf5 est la lumière qui guide.

### Layout Paradigm
Layout asymétrique avec des blocs décalés. Le hero utilise un split 60/40. Les sections alternent entre full-width et conteneur étroit. Les cartes des verticales sont décalées verticalement (staggered grid).

### Signature Elements
1. Des lignes SVG animées qui connectent les sections comme un circuit imprimé
2. Des bordures de cartes qui s'illuminent au hover avec un glow de la couleur d'accent
3. Des numéros de section surdimensionnés (style éditorial) en arrière-plan

### Interaction Philosophy
Les interactions sont précises et techniques — comme manipuler un outil de précision. Hover = illumination ciblée. Click = activation nette. Scroll = révélation progressive.

### Animation
- Entrée des éléments : clip-path reveal (de gauche à droite) + fade
- Lignes SVG : draw animation au scroll (stroke-dashoffset)
- Cartes : border-glow pulsant au hover
- Hero : titre apparaît lettre par lettre, puis sous-titre en fondu
- Timeline méthode : les étapes se connectent par une ligne qui se dessine au scroll

### Typography System
- Display : **Cabinet Grotesk** (Black pour H1, Bold pour H2) — géométrique, caractérielle
- Body : **DM Sans** (Regular 400, Medium 500) — lisible, moderne, neutre
- Numéros décoratifs : Cabinet Grotesk Extra Bold, 200px, opacity 5%

</text>
<probability>0.07</probability>
</response>

---

<response>
<text>

## Idée 2 : "Fluid Depth" — Glassmorphism organique

### Design Movement
Glassmorphism mature combiné à des formes organiques. Inspiré par l'esthétique des interfaces Apple Vision Pro et des dashboards fintech premium. Des surfaces translucides qui créent de la profondeur, avec des formes blob en arrière-plan.

### Core Principles
1. **Profondeur par la transparence** — Les cartes sont des surfaces givrées (backdrop-blur) qui laissent entrevoir les couches derrière
2. **Formes organiques** — Des blobs de couleur flous en arrière-plan créent une atmosphère vivante
3. **Hiérarchie par la lumière** — Les éléments importants sont plus lumineux, les secondaires plus sombres
4. **Fluidité** — Tout semble flotter et respirer, rien n'est rigide

### Color Philosophy
Le fond sombre est un océan profond. Les blobs de couleur (turquoise, vert, orange) sont des lumières sous-marines — diffuses, douces, jamais agressives. Les surfaces givrées captent et diffractent ces lumières. L'effet est atmosphérique et immersif.

### Layout Paradigm
Layout centré mais avec des éléments qui débordent du conteneur. Les cartes flottent à des hauteurs différentes (z-index + ombre). Le hero est full-viewport avec un blob animé en fond. Les sections utilisent un rythme de respiration : section dense → section aérée → section dense.

### Signature Elements
1. Cartes glassmorphism avec border gradient subtil (1px, semi-transparent)
2. Blobs de couleur animés en arrière-plan (CSS filter: blur + animation lente)
3. Micro-particules lumineuses qui suivent le curseur dans le hero

### Interaction Philosophy
Les interactions sont fluides et organiques. Les éléments répondent comme de l'eau — avec du rebond, de l'élasticité. Le hover fait "gonfler" légèrement les cartes. Le scroll est une plongée progressive.

### Animation
- Blobs : mouvement lent et continu (CSS keyframes, 20s loop)
- Cartes : scale(1.02) + ombre élargie au hover, spring easing
- Entrée au scroll : fade-in + translateY(20px) avec stagger 100ms
- Hero : le titre émerge du flou (filter: blur animé de 10px à 0)
- Transitions de page : fondu croisé doux (300ms)

### Typography System
- Display : **Satoshi** (Bold 700 pour H1, Medium 500 pour H2) — géométrique, contemporaine, distinctive
- Body : **Plus Jakarta Sans** (Regular 400, Medium 500) — ronde, chaleureuse, très lisible
- Accents : Satoshi Variable en italic pour les citations et la proposition de valeur

</text>
<probability>0.05</probability>
</response>

---

<response>
<text>

## Idée 3 : "Signal Grid" — Swiss Modernism digital

### Design Movement
Réinterprétation du Swiss Design (Helvetica, grilles strictes, clarté) dans un contexte digital sombre. Inspiré par les interfaces de terminaux, les dashboards de monitoring, et l'esthétique des sites comme Linear, Vercel, ou Stripe — mais avec la rigueur suisse.

### Core Principles
1. **Grille sacrée** — Un système de grille à 12 colonnes strictement respecté, avec des gouttières généreuses
2. **Typographie comme architecture** — Les titres sont des éléments architecturaux, pas juste du texte
3. **Signal vs bruit** — Chaque pixel a une raison d'être. Zéro décoration gratuite
4. **Monochrome + signal** — Le site est quasi monochrome (noir/blanc/gris), les 3 couleurs d'accent sont des "signaux" qui guident l'œil

### Color Philosophy
Le fond sombre est un tableau noir. Le texte blanc est la craie. Les couleurs d'accent sont des marqueurs fluorescents — utilisés uniquement pour souligner, pointer, signaler. Turquoise = "regardez ici" (CTA). Vert = "c'est actif" (badges, tags). Orange = "attention" (highlights). La parcimonie est la règle absolue.

### Layout Paradigm
Grille stricte à 12 colonnes avec des compositions asymétriques à l'intérieur. Le hero utilise un split 7/5. Les sections de contenu alternent entre 8 colonnes centrées et full-12 colonnes. Les cartes respectent la grille mais jouent avec les tailles (une carte large + deux petites).

### Signature Elements
1. Des lignes de grille très fines (#ffffff08) visibles en arrière-plan, évoquant du papier millimétré
2. Des labels/tags monoespace en petites capitales pour les catégories
3. Des séparateurs horizontaux fins avec un point d'accent coloré à une extrémité

### Interaction Philosophy
Les interactions sont précises et prévisibles — comme un instrument bien calibré. Pas de surprise, pas de fantaisie. Hover = changement d'état net (pas de transition molle). Focus = outline colorée. Les transitions sont rapides (200ms) et linéaires.

### Animation
- Entrée au scroll : translateY(12px) + opacity, 400ms, ease-out — simple et net
- Cartes : border-left passe de transparent à couleur d'accent au hover (200ms)
- Hero : titre slide-in depuis la gauche, sous-titre depuis la droite, CTA fade-in
- Timeline : les étapes apparaissent séquentiellement avec un délai de 150ms
- Pas de parallax, pas de particules, pas de blob — la pureté avant tout

### Typography System
- Display : **General Sans** (Semibold 600 pour H1, Medium 500 pour H2) — propre, moderne, suisse
- Body : **Outfit** (Regular 400, Medium 500) — géométrique, claire, excellente lisibilité
- Monospace : **JetBrains Mono** (pour les labels techniques, tags, badges)
- Titres en UPPERCASE avec letter-spacing élargi pour les labels de section

</text>
<probability>0.04</probability>
</response>

---

## Choix retenu : Idée 2 — "Fluid Depth" (Glassmorphism organique)

### Justification
Cette approche est la plus alignée avec le brief Lleco pour plusieurs raisons :
1. **L'inspiration crypto/fintech** du brief (SwissBorg, Aave, Zyfi) correspond exactement à l'esthétique glassmorphism + fond sombre + accents colorés
2. **Le côté "premium mais accessible"** est parfaitement servi par les surfaces givrées qui adoucissent la rigueur du fond sombre
3. **Les 3 couleurs d'accent** prennent vie naturellement comme des sources lumineuses dans un environnement sombre
4. **La fluidité** reflète la posture de Lleco : accessible, humaine, pas rigide
5. **Satoshi + Plus Jakarta Sans** sont des choix typographiques distinctifs qui respectent l'interdiction d'Inter/Roboto tout en restant très lisibles
