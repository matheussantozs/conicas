        /**
         * MÓDULO 1: BASE DE CONHECIMENTO DAS CÔNICAS
         * Centraliza cores, ângulos de corte, fórmulas, termos e propriedades geométricas.
         */
        const CONICS_DATA = {
            circulo: {
                id: 'circulo',
                name: 'CÍRCULO',
                title: 'Círculo (Circunferência)',
                colorHex: '#38bdf8',
                colorInt: 0x38bdf8,
                angleLabel: 'Plano Horizontal (θ = 0°)',
                eccentricity: 'e = 0',
                shortDesc: 'Obtido quando o plano corta o cone perpendicularmente ao seu eixo central. Todos os pontos da curva estão à mesma distância r do centro.',
                formulaReducedHTML: `(x - h)<sup>2</sup> + (y - k)<sup>2</sup> = r<sup>2</sup>`,
                formulaOriginHTML: `x<sup>2</sup> + y<sup>2</sup> = r<sup>2</sup>`,
                formulaMiniText: `(x - h)² + (y - k)² = r²`,
                terms: [
                    { symbol: '(h, k)', desc: 'Coordenadas do centro do círculo no plano cartesiano.' },
                    { symbol: 'r', desc: 'Raio — distância constante do centro até qualquer ponto da borda.' },
                    { symbol: 'd = 2r', desc: 'Diâmetro — corda máxima que passa exatamente pelo centro.' },
                    { symbol: 'e = 0', desc: 'Excentricidade nula (não possui achatamento).' }
                ],
                properties2D: [
                    {
                        id: 'centro',
                        label: 'Centro C(h, k)',
                        color: '#f43f5e',
                        desc: 'Ponto central equidistante de todos os pontos da circunferência.',
                        relation: 'C = (h, k)'
                    },
                    {
                        id: 'raio',
                        label: 'Raio (r)',
                        color: '#38bdf8',
                        desc: 'Segmento que liga o centro C até qualquer ponto P(x, y) da curva.',
                        relation: 'r = √[(x - h)² + (y - k)²]'
                    },
                    {
                        id: 'diametro',
                        label: 'Diâmetro (2r)',
                        color: '#fbbf24',
                        desc: 'Segmento que atravessa o centro ligando dois pontos opostos da circunferência.',
                        relation: 'D = 2 · r'
                    }
                ]
            },

            elipse: {
                id: 'elipse',
                name: 'ELIPSE',
                title: 'Elipse',
                colorHex: '#34d399',
                colorInt: 0x34d399,
                angleLabel: 'Plano Inclinado (0° < θ < α)',
                eccentricity: '0 < e < 1',
                shortDesc: 'Formada por um corte oblíquo que atravessa completamente apenas um lado do cone. A soma das distâncias de qualquer ponto aos dois focos é constante (2a).',
                formulaReducedHTML: `
                    <span class="fraction"><span class="fraction-num">(x - h)<sup>2</sup></span><span class="fraction-den">a<sup>2</sup></span></span>
                    +
                    <span class="fraction"><span class="fraction-num">(y - k)<sup>2</sup></span><span class="fraction-den">b<sup>2</sup></span></span>
                    = 1
                `,
                formulaOriginHTML: `
                    <span class="fraction"><span class="fraction-num">x<sup>2</sup></span><span class="fraction-den">a<sup>2</sup></span></span>
                    +
                    <span class="fraction"><span class="fraction-num">y<sup>2</sup></span><span class="fraction-den">b<sup>2</sup></span></span>
                    = 1
                `,
                formulaMiniText: `(x-h)²/a² + (y-k)²/b² = 1`,
                terms: [
                    { symbol: '(h, k)', desc: 'Centro da elipse (ponto médio entre os dois focos).' },
                    { symbol: 'a', desc: 'Semieixo maior — distância do centro até os vértices principais.' },
                    { symbol: 'b', desc: 'Semieixo menor — distância do centro até os vértices secundários.' },
                    { symbol: 'c', desc: 'Semidistância focal — distância do centro até cada foco (F₁ e F₂).' },
                    { symbol: 'a² = b² + c²', desc: 'Relação pitagórica fundamental da elipse.' }
                ],
                properties2D: [
                    {
                        id: 'focos',
                        label: 'Focos (F₁, F₂)',
                        color: '#f43f5e',
                        desc: 'Dois pontos fixos no eixo maior. Para qualquer ponto P da elipse, PF₁ + PF₂ = 2a.',
                        relation: 'Distância entre focos = 2c'
                    },
                    {
                        id: 'semieixos',
                        label: 'Semieixos (a e b)',
                        color: '#34d399',
                        desc: 'O semieixo maior (a) define o comprimento máximo e o menor (b) define a largura.',
                        relation: 'a² = b² + c²'
                    },
                    {
                        id: 'vertices',
                        label: 'Vértices (A₁, A₂, B₁, B₂)',
                        color: '#fbbf24',
                        desc: 'Extremidades dos eixos maior (2a) e menor (2b) que tocam a curva.',
                        relation: 'Eixo Maior = 2a | Eixo Menor = 2b'
                    }
                ]
            },

            parabola: {
                id: 'parabola',
                name: 'PARÁBOLA',
                title: 'Parábola',
                colorHex: '#fbbf24',
                colorInt: 0xfbbf24,
                angleLabel: 'Paralelo à Geratriz (θ = α)',
                eccentricity: 'e = 1',
                shortDesc: 'Surge quando o plano de corte é exatamente paralelo à lateral (geratriz) do cone. Cada ponto da curva tem a mesma distância até o Foco e até a Reta Diretriz.',
                formulaReducedHTML: `(x - h)<sup>2</sup> = 4p(y - k)`,
                formulaOriginHTML: `x<sup>2</sup> = 4py`,
                formulaMiniText: `(x - h)² = 4p(y - k)`,
                terms: [
                    { symbol: 'V(h, k)', desc: 'Vértice da parábola — ponto de curvatura máxima onde a curva muda de direção.' },
                    { symbol: 'p', desc: 'Parâmetro focal — distância dirigida do vértice V até o foco F (e até a diretriz).' },
                    { symbol: 'F', desc: 'Foco — ponto fixo interno que atrai os raios paralelos ao eixo de simetria.' },
                    { symbol: 'd', desc: 'Reta Diretriz — reta externa perpendicular ao eixo de simetria.' }
                ],
                properties2D: [
                    {
                        id: 'vertice',
                        label: 'Vértice V(h, k)',
                        color: '#38bdf8',
                        desc: 'Ponto médio exato entre o Foco e a Reta Diretriz.',
                        relation: 'd(V, F) = d(V, Diretriz) = |p|'
                    },
                    {
                        id: 'foco_diretriz',
                        label: 'Foco (F) e Diretriz',
                        color: '#f43f5e',
                        desc: 'Qualquer ponto P da parábola possui distância igual ao Foco F e à Reta Diretriz.',
                        relation: 'd(P, F) = d(P, Diretriz)'
                    },
                    {
                        id: 'parametro',
                        label: 'Parâmetro (p) e Eixo',
                        color: '#fbbf24',
                        desc: 'O eixo de simetria passa por V e F. A abertura na altura do foco (Latus Rectum) vale |4p|.',
                        relation: 'Latus Rectum = |4p|'
                    }
                ]
            },

            hiperbole: {
                id: 'hiperbole',
                name: 'HIPÉRBOLE',
                title: 'Hipérbole',
                colorHex: '#fb7185',
                colorInt: 0xfb7185,
                angleLabel: 'Atravessa Duas Folhas (θ > α)',
                eccentricity: 'e > 1',
                shortDesc: 'Obtida quando o plano corta ambas as partes (superior e inferior) do cone duplo, gerando dois ramos abertos e simétricos.',
                formulaReducedHTML: `
                    <span class="fraction"><span class="fraction-num">(x - h)<sup>2</sup></span><span class="fraction-den">a<sup>2</sup></span></span>
                    -
                    <span class="fraction"><span class="fraction-num">(y - k)<sup>2</sup></span><span class="fraction-den">b<sup>2</sup></span></span>
                    = 1
                `,
                formulaOriginHTML: `
                    <span class="fraction"><span class="fraction-num">x<sup>2</sup></span><span class="fraction-den">a<sup>2</sup></span></span>
                    -
                    <span class="fraction"><span class="fraction-num">y<sup>2</sup></span><span class="fraction-den">b<sup>2</sup></span></span>
                    = 1
                `,
                formulaMiniText: `(x-h)²/a² - (y-k)²/b² = 1`,
                terms: [
                    { symbol: '(h, k)', desc: 'Centro da hipérbole (interseção das duas assíntotas).' },
                    { symbol: 'a', desc: 'Semieixo real — distância do centro até cada vértice dos ramos.' },
                    { symbol: 'b', desc: 'Semieixo imaginário — determina a inclinação das assíntotas.' },
                    { symbol: 'c', desc: 'Semidistância focal — distância do centro até cada foco (c > a).' },
                    { symbol: 'c² = a² + b²', desc: 'Relação fundamental da hipérbole (c é a hipotenusa).' }
                ],
                properties2D: [
                    {
                        id: 'focos_hip',
                        label: 'Focos (F₁, F₂)',
                        color: '#fb7185',
                        desc: 'Localizados dentro de cada ramo. A diferença absoluta das distâncias de P aos focos é constante: |PF₁ - PF₂| = 2a.',
                        relation: 'c² = a² + b² (c > a)'
                    },
                    {
                        id: 'assintotas',
                        label: 'Assíntotas',
                        color: '#38bdf8',
                        desc: 'Duas retas diagonais que guiam os ramos da hipérbole ao infinito sem nunca tocá-los.',
                        relation: 'y - k = ±(b/a)(x - h)'
                    },
                    {
                        id: 'vertices_hip',
                        label: 'Vértices (A₁, A₂)',
                        color: '#fbbf24',
                        desc: 'Pontos mais próximos entre os dois ramos da hipérbole, distantes 2a entre si.',
                        relation: 'Eixo Real = 2a'
                    }
                ]
            }
        };


        /**
         * MÓDULO 2: MOTOR 3D (THREE.JS)
         * Renderiza o cone duplo (ampulheta), a "folha" semitransparente que atravessa o cone,
         * e calcula matematicamente a curva exata de interseção em 3D.
         * Também detecta clique/tap diretamente na folha 3D para abrir a inspeção 2D.
         */
        class Conic3DEngine {
            constructor(canvasId, wrapperId, onSheetClick) {
                this.canvas = document.getElementById(canvasId);
                this.wrapper = document.getElementById(wrapperId);
                this.onSheetClick = onSheetClick;

                this.scene = new THREE.Scene();
                this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
                this.renderer = new THREE.WebGLRenderer({
                    canvas: this.canvas,
                    antialias: true,
                    alpha: true
                });
                this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

                // Parâmetros geométricos do cone duplo: x² + z² = (k * y)²
                this.coneHeight = 2.6; // Altura de cada metade
                this.coneRadius = 1.5; // Raio na base superior/inferior
                this.slopeK = this.coneRadius / this.coneHeight; // tan(α)

                // Controle de órbita manual suave
                this.spherical = { radius: 7.4, theta: 0.65, phi: 1.18 };
                this.isDragging = false;
                this.dragMoved = false;
                this.prevPointer = { x: 0, y: 0 };

                // Raycaster para detectar clique na folha
                this.raycaster = new THREE.Raycaster();
                this.pointerNDC = new THREE.Vector2();

                this.currentConic = 'circulo';
                this.targetPlane = { rotX: 0, rotZ: 0, posY: 1.1, posX: 0 };
                this.currentPlane = { rotX: 0, rotZ: 0, posY: 1.1, posX: 0 };

                this.initLights();
                this.initCones();
                this.initCuttingSheet();
                this.bindEvents();
                this.resize();
            }

            initLights() {
                const ambient = new THREE.AmbientLight(0xffffff, 0.75);
                this.scene.add(ambient);

                const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 0.9);
                dirLight1.position.set(5, 8, 6);
                this.scene.add(dirLight1);

                const dirLight2 = new THREE.DirectionalLight(0xf472b6, 0.5);
                dirLight2.position.set(-6, -4, -5);
                this.scene.add(dirLight2);
            }

            initCones() {
                this.coneGroup = new THREE.Group();

                // Material translúcido elegante para o cone duplo
                const coneMaterial = new THREE.MeshPhysicalMaterial({
                    color: 0x64748b,
                    transparent: true,
                    opacity: 0.24,
                    roughness: 0.25,
                    metalness: 0.1,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });

                const wireMaterial = new THREE.LineBasicMaterial({
                    color: 0x94a3b8,
                    transparent: true,
                    opacity: 0.18
                });

                // Cone Superior (vértice na origem 0,0,0 e base em y = +coneHeight)
                const topGeo = new THREE.ConeGeometry(this.coneRadius, this.coneHeight, 48, 1, true);
                topGeo.rotateX(Math.PI); // Inverte para ponta ficar embaixo
                topGeo.translate(0, this.coneHeight / 2, 0);
                const topCone = new THREE.Mesh(topGeo, coneMaterial);
                const topWire = new THREE.LineSegments(new THREE.WireframeGeometry(topGeo), wireMaterial);

                // Cone Inferior (vértice na origem 0,0,0 e base em y = -coneHeight)
                const botGeo = new THREE.ConeGeometry(this.coneRadius, this.coneHeight, 48, 1, true);
                botGeo.translate(0, -this.coneHeight / 2, 0);
                const botCone = new THREE.Mesh(botGeo, coneMaterial);
                const botWire = new THREE.LineSegments(new THREE.WireframeGeometry(botGeo), wireMaterial);

                // Eixo central vertical tracejado
                const axisGeo = new THREE.BufferGeometry().setFromPoints([
                    new THREE.Vector3(0, -this.coneHeight - 0.3, 0),
                    new THREE.Vector3(0, this.coneHeight + 0.3, 0)
                ]);
                const axisLine = new THREE.Line(
                    axisGeo,
                    new THREE.LineDashedMaterial({ color: 0x475569, dashSize: 0.15, gapSize: 0.1 })
                );
                axisLine.computeLineDistances();

                this.coneGroup.add(topCone, topWire, botCone, botWire, axisLine);
                this.scene.add(this.coneGroup);
            }

            initCuttingSheet() {
                // Grupo da "folha" que atravessa o cone
                this.sheetGroup = new THREE.Group();

                // A folha retangular semitransparente
                const sheetGeo = new THREE.PlaneGeometry(3.8, 3.8);
                this.sheetMat = new THREE.MeshPhysicalMaterial({
                    color: 0x38bdf8,
                    transparent: true,
                    opacity: 0.28,
                    roughness: 0.15,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                this.sheetMesh = new THREE.Mesh(sheetGeo, this.sheetMat);
                this.sheetMesh.rotation.x = -Math.PI / 2; // Inicialmente horizontal

                // Borda brilhante da folha para parecer uma lâmina/folha bem definida
                const edgesGeo = new THREE.EdgesGeometry(sheetGeo);
                this.sheetBorderMat = new THREE.LineBasicMaterial({
                    color: 0x38bdf8,
                    transparent: true,
                    opacity: 0.85
                });
                const sheetBorders = new THREE.LineSegments(edgesGeo, this.sheetBorderMat);
                sheetBorders.rotation.x = -Math.PI / 2;

                // Grupo onde desenhamos a curva 3D exata resultante da interseção
                this.intersectionGroup = new THREE.Group();

                this.sheetGroup.add(this.sheetMesh, sheetBorders);
                this.scene.add(this.sheetGroup);
                this.scene.add(this.intersectionGroup);
            }

            /**
             * Define a configuração alvo do plano de corte conforme a cônica escolhida
             */
            setConic(conicKey) {
                this.currentConic = conicKey;
                const data = CONICS_DATA[conicKey];
                const alpha = Math.atan(this.slopeK); // Ângulo da geratriz com o eixo vertical
                const planeTiltForParabola = (Math.PI / 2) - alpha; // Inclinação horizontal paralela à geratriz

                switch (conicKey) {
                    case 'circulo':
                        this.targetPlane = { rotZ: 0, posY: 1.25, posX: 0 };
                        break;
                    case 'elipse':
                        this.targetPlane = { rotZ: 0.42, posY: 1.35, posX: 0 };
                        break;
                    case 'parabola':
                        // Paralelo à parede do cone superior
                        this.targetPlane = { rotZ: planeTiltForParabola, posY: 0.85, posX: 0 };
                        break;
                    case 'hiperbole':
                        // Corte quase vertical atravessando os dois cones
                        this.targetPlane = { rotZ: 1.38, posY: 0, posX: 0.55 };
                        break;
                }

                this.sheetMat.color.setHex(data.colorInt);
                this.sheetBorderMat.color.setHex(data.colorInt);
                this.rebuildIntersectionCurve();
            }

            /**
             * Calcula os pontos 3D exatos onde o plano intercepta o cone duplo
             * Equação do cone: x² + z² = (k * y)²
             * Plano definido por ponto P0(posX, posY, 0) e inclinação rotZ:
             * y(u) = posY + u * sin(rotZ), x(u) = posX + u * cos(rotZ)
             */
            rebuildIntersectionCurve() {
                // Limpa curvas anteriores
                while (this.intersectionGroup.children.length > 0) {
                    const obj = this.intersectionGroup.children[0];
                    obj.geometry.dispose();
                    this.intersectionGroup.remove(obj);
                }

                const colorHex = CONICS_DATA[this.currentConic].colorInt;
                const lineMat = new THREE.LineBasicMaterial({ color: colorHex, linewidth: 3 });

                // Geramos tubos finos para a curva ficar bem visível em qualquer WebGL
                const buildTubeFromPoints = (pts) => {
                    if (pts.length < 3) return;
                    const curve = new THREE.CatmullRomCurve3(pts, this.currentConic === 'circulo' || this.currentConic === 'elipse');
                    const tubeGeo = new THREE.TubeGeometry(curve, 96, 0.036, 8, this.currentConic === 'circulo' || this.currentConic === 'elipse');
                    const tubeMat = new THREE.MeshBasicMaterial({ color: colorHex });
                    this.intersectionGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
                };

                const { rotZ, posY, posX } = this.targetPlane;
                const cosT = Math.cos(rotZ);
                const sinT = Math.sin(rotZ);
                const k = this.slopeK;

                const branchPositive = [];
                const branchNegative = [];

                // Varre o parâmetro u ao longo da folha
                const steps = 160;
                const uMin = -1.85;
                const uMax = 1.85;

                for (let i = 0; i <= steps; i++) {
                    const u = uMin + (i / steps) * (uMax - uMin);
                    const x = posX + u * cosT;
                    const y = posY + u * sinT;

                    if (Math.abs(y) > this.coneHeight) continue;

                    const zSquared = (k * y) * (k * y) - x * x;
                    if (zSquared >= 0) {
                        const z = Math.sqrt(zSquared);
                        if (this.currentConic === 'circulo' || this.currentConic === 'elipse') {
                            // Para curvas fechadas, organizamos em contorno contínuo
                            branchPositive.push(new THREE.Vector3(x, y, z));
                            branchNegative.unshift(new THREE.Vector3(x, y, -z));
                        } else {
                            // Para parábola e hipérbole, separamos ramos superior/inferior
                            if (y >= 0) {
                                branchPositive.push({ x, y, z });
                            } else {
                                branchNegative.push({ x, y, z });
                            }
                        }
                    }
                }

                if (this.currentConic === 'circulo' || this.currentConic === 'elipse') {
                    const closedLoop = [...branchPositive, ...branchNegative];
                    buildTubeFromPoints(closedLoop);
                } else {
                    // Ordena cada ramo aberto de -z até +z
                    const formatOpenBranch = (raw) => {
                        const neg = raw.map(p => new THREE.Vector3(p.x, p.y, -p.z)).reverse();
                        const pos = raw.map(p => new THREE.Vector3(p.x, p.y, p.z));
                        return [...neg, ...pos];
                    };
                    if (branchPositive.length > 2) buildTubeFromPoints(formatOpenBranch(branchPositive));
                    if (branchNegative.length > 2) buildTubeFromPoints(formatOpenBranch(branchNegative));
                }
            }

            resetCamera() {
                this.spherical = { radius: 7.4, theta: 0.65, phi: 1.18 };
            }

            bindEvents() {
                // Mouse & Touch para girar o cone
                const onPointerDown = (e) => {
                    this.isDragging = true;
                    this.dragMoved = false;
                    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                    this.prevPointer = { x: clientX, y: clientY };
                };

                const onPointerMove = (e) => {
                    const rect = this.canvas.getBoundingClientRect();
                    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

                    // Atualiza NDC para hover/clique na folha
                    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
                    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;

                    if (!this.isDragging) {
                        this.checkSheetHover();
                        return;
                    }

                    const dx = clientX - this.prevPointer.x;
                    const dy = clientY - this.prevPointer.y;
                    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) this.dragMoved = true;

                    this.spherical.theta -= dx * 0.008;
                    this.spherical.phi = Math.max(0.25, Math.min(Math.PI - 0.25, this.spherical.phi - dy * 0.008));
                    this.prevPointer = { x: clientX, y: clientY };
                };

                const onPointerUp = (e) => {
                    if (this.isDragging && !this.dragMoved) {
                        // Foi um clique rápido (não arraste): verifica se clicou na folha!
                        this.handleCanvasClick();
                    }
                    this.isDragging = false;
                };

                this.wrapper.addEventListener('mousedown', onPointerDown);
                window.addEventListener('mousemove', onPointerMove);
                window.addEventListener('mouseup', onPointerUp);

                this.wrapper.addEventListener('touchstart', onPointerDown, { passive: true });
                window.addEventListener('touchmove', onPointerMove, { passive: true });
                window.addEventListener('touchend', onPointerUp);

                // Zoom com scroll
                this.wrapper.addEventListener('wheel', (e) => {
                    e.preventDefault();
                    this.spherical.radius = Math.max(4.5, Math.min(12, this.spherical.radius + e.deltaY * 0.004));
                }, { passive: false });

                window.addEventListener('resize', () => this.resize());
            }

            checkSheetHover() {
                this.raycaster.setFromCamera(this.pointerNDC, this.camera);
                const hits = this.raycaster.intersectObject(this.sheetMesh);
                if (hits.length > 0) {
                    this.wrapper.style.cursor = 'pointer';
                    this.sheetMat.opacity = 0.42;
                } else {
                    this.wrapper.style.cursor = this.isDragging ? 'grabbing' : 'grab';
                    this.sheetMat.opacity = 0.26;
                }
            }

            handleCanvasClick() {
                this.raycaster.setFromCamera(this.pointerNDC, this.camera);
                const hits = this.raycaster.intersectObject(this.sheetMesh);
                if (hits.length > 0 && typeof this.onSheetClick === 'function') {
                    this.onSheetClick();
                }
            }

            resize() {
                const width = this.wrapper.clientWidth;
                const height = this.wrapper.clientHeight;
                if (width === 0 || height === 0) return;
                this.camera.aspect = width / height;
                this.camera.updateProjectionMatrix();
                this.renderer.setSize(width, height, false);
            }

            animate() {
                requestAnimationFrame(() => this.animate());

                // Interpolação suave da folha ao trocar de cônica
                const lerp = 0.12;
                this.currentPlane.rotZ += (this.targetPlane.rotZ - this.currentPlane.rotZ) * lerp;
                this.currentPlane.posY += (this.targetPlane.posY - this.currentPlane.posY) * lerp;
                this.currentPlane.posX += (this.targetPlane.posX - this.currentPlane.posX) * lerp;

                this.sheetGroup.rotation.z = this.currentPlane.rotZ;
                this.sheetGroup.position.set(this.currentPlane.posX, this.currentPlane.posY, 0);

                // Atualiza posição orbital da câmera
                const { radius, theta, phi } = this.spherical;
                this.camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
                this.camera.position.y = radius * Math.cos(phi);
                this.camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
                this.camera.lookAt(0, 0, 0);

                this.renderer.render(this.scene, this.camera);
            }
        }


        /**
         * MÓDULO 3: VISUALIZADOR 2D DE PROPRIEDADES DA FOLHA AMPLIADA
         * Desenha em Canvas 2D de alta definição a cônica resultante na folha
         * e destaca interativamente Focos, Vértices, Raios, Eixos, Diretriz e Assíntotas.
         */
        class Conic2DSheetViewer {
            constructor(canvasId) {
                this.canvas = document.getElementById(canvasId);
                this.ctx = this.canvas.getContext('2d');
                this.conicKey = 'circulo';
                this.activeProperty = 'all'; // 'all' ou id específico da propriedade
            }

            setState(conicKey, activeProperty = 'all') {
                this.conicKey = conicKey;
                this.activeProperty = activeProperty;
                this.render();
            }

            render() {
                const parent = this.canvas.parentElement;
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                const w = parent.clientWidth || 500;
                const h = parent.clientHeight || 380;

                this.canvas.width = w * dpr;
                this.canvas.height = h * dpr;
                this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                const ctx = this.ctx;
                ctx.clearRect(0, 0, w, h);

                const cx = w / 2;
                const cy = h / 2;
                const data = CONICS_DATA[this.conicKey];

                // 1. Grade cartesiana da folha
                this.drawGrid(ctx, w, h, cx, cy);

                // 2. Desenha a cônica específica e suas propriedades
                switch (this.conicKey) {
                    case 'circulo':
                        this.drawCircle(ctx, cx, cy, Math.min(w, h) * 0.31, data.colorHex);
                        break;
                    case 'elipse':
                        this.drawEllipse(ctx, cx, cy, w * 0.34, h * 0.22, data.colorHex);
                        break;
                    case 'parabola':
                        this.drawParabola(ctx, cx, cy, Math.min(w, h) * 0.11, data.colorHex);
                        break;
                    case 'hiperbole':
                        this.drawHyperbola(ctx, cx, cy, w * 0.13, h * 0.14, data.colorHex);
                        break;
                }
            }

            drawGrid(ctx, w, h, cx, cy) {
                const step = 28;
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
                ctx.lineWidth = 1;

                for (let x = cx % step; x < w; x += step) {
                    ctx.beginPath();
                    ctx.moveTo(x, 0);
                    ctx.lineTo(x, h);
                    ctx.stroke();
                }
                for (let y = cy % step; y < h; y += step) {
                    ctx.beginPath();
                    ctx.moveTo(0, y);
                    ctx.lineTo(w, y);
                    ctx.stroke();
                }

                // Eixos X e Y principais
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(16, cy);
                ctx.lineTo(w - 16, cy);
                ctx.moveTo(cx, 16);
                ctx.lineTo(cx, h - 16);
                ctx.stroke();

                ctx.fillStyle = '#64748b';
                ctx.font = '600 11px Inter, sans-serif';
                ctx.fillText('x', w - 22, cy - 8);
                ctx.fillText('y', cx + 8, 22);
            }

            drawPoint(ctx, x, y, color, label, offset = { x: 8, y: -8 }) {
                ctx.save();
                ctx.fillStyle = color;
                ctx.shadowColor = color;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(x, y, 5.5, 0, Math.PI * 2);
                ctx.fill();

                ctx.shadowBlur = 0;
                ctx.font = 'bold 12px Inter, sans-serif';
                ctx.fillStyle = '#f8fafc';
                ctx.fillText(label, x + offset.x, y + offset.y);
                ctx.restore();
            }

            drawCircle(ctx, cx, cy, r, color) {
                const show = (id) => this.activeProperty === 'all' || this.activeProperty === id;

                // Curva principal
                ctx.save();
                ctx.strokeStyle = color;
                ctx.lineWidth = 3.5;
                ctx.shadowColor = color;
                ctx.shadowBlur = 12;
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();

                // Diâmetro (2r)
                if (show('diametro')) {
                    ctx.save();
                    ctx.strokeStyle = '#fbbf24';
                    ctx.lineWidth = 2.5;
                    ctx.setLineDash([6, 4]);
                    ctx.beginPath();
                    ctx.moveTo(cx - r, cy);
                    ctx.lineTo(cx + r, cy);
                    ctx.stroke();
                    ctx.fillStyle = '#fbbf24';
                    ctx.font = 'bold 12px Inter, sans-serif';
                    ctx.fillText('Diâmetro = 2r', cx - 38, cy + 18);
                    ctx.restore();
                }

                // Raio (r)
                if (show('raio')) {
                    const angle = -Math.PI / 4;
                    const px = cx + r * Math.cos(angle);
                    const py = cy + r * Math.sin(angle);
                    ctx.save();
                    ctx.strokeStyle = '#38bdf8';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(cx, cy);
                    ctx.lineTo(px, py);
                    ctx.stroke();
                    ctx.fillStyle = '#38bdf8';
                    ctx.font = 'bold 13px Inter, sans-serif';
                    ctx.fillText('r', (cx + px) / 2 - 12, (cy + py) / 2 - 6);
                    ctx.restore();
                }

                // Centro
                if (show('centro')) {
                    this.drawPoint(ctx, cx, cy, '#f43f5e', 'Centro C(h, k)', { x: 10, y: 16 });
                }
            }

            drawEllipse(ctx, cx, cy, a, b, color) {
                const show = (id) => this.activeProperty === 'all' || this.activeProperty === id;
                const c = Math.sqrt(Math.max(0, a * a - b * b));

                // Curva da Elipse
                ctx.save();
                ctx.strokeStyle = color;
                ctx.lineWidth = 3.5;
                ctx.shadowColor = color;
                ctx.shadowBlur = 12;
                ctx.beginPath();
                ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();

                // Semieixos a e b
                if (show('semieixos')) {
                    ctx.save();
                    // Semieixo maior a
                    ctx.strokeStyle = '#34d399';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(cx, cy);
                    ctx.lineTo(cx + a, cy);
                    ctx.stroke();
                    ctx.fillStyle = '#34d399';
                    ctx.font = 'bold 13px Inter, sans-serif';
                    ctx.fillText('a (semieixo maior)', cx + a * 0.25, cy - 8);

                    // Semieixo menor b
                    ctx.strokeStyle = '#38bdf8';
                    ctx.beginPath();
                    ctx.moveTo(cx, cy);
                    ctx.lineTo(cx, cy - b);
                    ctx.stroke();
                    ctx.fillStyle = '#38bdf8';
                    ctx.fillText('b', cx + 8, cy - b * 0.5);
                    ctx.restore();
                }

                // Focos F1 e F2
                if (show('focos')) {
                    this.drawPoint(ctx, cx - c, cy, '#f43f5e', 'F₁', { x: -8, y: -10 });
                    this.drawPoint(ctx, cx + c, cy, '#f43f5e', 'F₂', { x: -6, y: -10 });

                    // Triângulo ilustrativo PF1 + PF2 = 2a
                    const px = cx + a * Math.cos(-Math.PI / 3);
                    const py = cy + b * Math.sin(-Math.PI / 3);
                    ctx.save();
                    ctx.strokeStyle = 'rgba(244, 63, 94, 0.65)';
                    ctx.setLineDash([5, 4]);
                    ctx.lineWidth = 1.8;
                    ctx.beginPath();
                    ctx.moveTo(cx - c, cy);
                    ctx.lineTo(px, py);
                    ctx.lineTo(cx + c, cy);
                    ctx.stroke();
                    ctx.restore();
                    this.drawPoint(ctx, px, py, '#f8fafc', 'P', { x: 6, y: -6 });
                }

                // Vértices
                if (show('vertices')) {
                    this.drawPoint(ctx, cx - a, cy, '#fbbf24', 'A₁', { x: -22, y: 4 });
                    this.drawPoint(ctx, cx + a, cy, '#fbbf24', 'A₂', { x: 8, y: 4 });
                    this.drawPoint(ctx, cx, cy - b, '#fbbf24', 'B₁', { x: -8, y: -10 });
                    this.drawPoint(ctx, cx, cy + b, '#fbbf24', 'B₂', { x: -8, y: 18 });
                }
            }

            drawParabola(ctx, cx, cy, p, color) {
                const show = (id) => this.activeProperty === 'all' || this.activeProperty === id;
                const vertexY = cy + p * 0.8; // Vértice ligeiramente abaixo do centro para caber bem

                // Curva da Parábola: x² = 4p(y_local) -> y_canvas = vertexY - x² / (4p)
                ctx.save();
                ctx.strokeStyle = color;
                ctx.lineWidth = 3.5;
                ctx.shadowColor = color;
                ctx.shadowBlur = 12;
                ctx.beginPath();
                const maxOffset = Math.min(cx - 35, 190);
                for (let dx = -maxOffset; dx <= maxOffset; dx += 3) {
                    const py = vertexY - (dx * dx) / (4 * p);
                    if (py < 18) continue;
                    if (dx === -maxOffset) ctx.moveTo(cx + dx, py);
                    else ctx.lineTo(cx + dx, py);
                }
                ctx.stroke();
                ctx.restore();

                const focusY = vertexY - p;
                const directrixY = vertexY + p;

                // Foco e Diretriz
                if (show('foco_diretriz')) {
                    // Reta Diretriz
                    ctx.save();
                    ctx.strokeStyle = '#f43f5e';
                    ctx.lineWidth = 2.5;
                    ctx.setLineDash([7, 5]);
                    ctx.beginPath();
                    ctx.moveTo(30, directrixY);
                    ctx.lineTo(cx * 2 - 30, directrixY);
                    ctx.stroke();
                    ctx.fillStyle = '#f43f5e';
                    ctx.font = 'bold 12px Inter, sans-serif';
                    ctx.fillText('Reta Diretriz (d)', 36, directrixY - 7);
                    ctx.restore();

                    // Foco
                    this.drawPoint(ctx, cx, focusY, '#f43f5e', 'Foco (F)', { x: 10, y: 4 });
                }

                // Parâmetro p e Latus Rectum
                if (show('parametro')) {
                    ctx.save();
                    ctx.strokeStyle = '#fbbf24';
                    ctx.lineWidth = 2;
                    ctx.setLineDash([4, 4]);
                    // Latus Rectum na altura do foco (largura = 4p)
                    ctx.beginPath();
                    ctx.moveTo(cx - 2 * p, focusY);
                    ctx.lineTo(cx + 2 * p, focusY);
                    ctx.stroke();
                    ctx.fillStyle = '#fbbf24';
                    ctx.font = 'bold 11px Inter, sans-serif';
                    ctx.fillText('Latus Rectum = 4p', cx + 2 * p + 6, focusY + 4);
                    ctx.restore();
                }

                // Vértice
                if (show('vertice')) {
                    this.drawPoint(ctx, cx, vertexY, '#38bdf8', 'Vértice V(h, k)', { x: 10, y: 14 });
                }
            }

            drawHyperbola(ctx, cx, cy, a, b, color) {
                const show = (id) => this.activeProperty === 'all' || this.activeProperty === id;
                const c = Math.sqrt(a * a + b * b);

                // Assíntotas: y = ±(b/a)x
                if (show('assintotas')) {
                    ctx.save();
                    ctx.strokeStyle = '#38bdf8';
                    ctx.lineWidth = 1.8;
                    ctx.setLineDash([6, 5]);
                    const spanX = cx - 24;
                    const spanY = spanX * (b / a);

                    ctx.beginPath();
                    ctx.moveTo(cx - spanX, cy - spanY);
                    ctx.lineTo(cx + spanX, cy + spanY);
                    ctx.moveTo(cx - spanX, cy + spanY);
                    ctx.lineTo(cx + spanX, cy - spanY);
                    ctx.stroke();

                    ctx.fillStyle = '#38bdf8';
                    ctx.font = 'bold 11px Inter, sans-serif';
                    ctx.fillText('Assíntota', cx + spanX * 0.55, cy - spanY * 0.55 - 8);
                    ctx.restore();
                }

                // Ramos da Hipérbole (x = ±a * cosh(t), y = b * sinh(t))
                ctx.save();
                ctx.strokeStyle = color;
                ctx.lineWidth = 3.5;
                ctx.shadowColor = color;
                ctx.shadowBlur = 12;

                [-1, 1].forEach((dir) => {
                    ctx.beginPath();
                    for (let t = -1.55; t <= 1.55; t += 0.05) {
                        const px = cx + dir * a * Math.cosh(t);
                        const py = cy + b * Math.sinh(t);
                        if (px < 16 || px > cx * 2 - 16 || py < 16 || py > cy * 2 - 16) continue;
                        if (t === -1.55) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.stroke();
                });
                ctx.restore();

                // Focos
                if (show('focos_hip')) {
                    this.drawPoint(ctx, cx - c, cy, '#fb7185', 'F₁', { x: -16, y: -10 });
                    this.drawPoint(ctx, cx + c, cy, '#fb7185', 'F₂', { x: 8, y: -10 });
                }

                // Vértices
                if (show('vertices_hip')) {
                    this.drawPoint(ctx, cx - a, cy, '#fbbf24', 'A₁', { x: -18, y: 16 });
                    this.drawPoint(ctx, cx + a, cy, '#fbbf24', 'A₂', { x: 6, y: 16 });
                }
            }
        }


        /**
         * MÓDULO 4: CONTROLADOR DE INTERFACE (UI & ESTADO)
         * Conecta a Tela 1, Tela 2, Dropdown, Quadros de Fórmulas/Termos e Modais.
         */
        window.onload = function () {
            let selectedConic = 'circulo';

            // Referências de DOM
            const screenIntro = document.getElementById('screen-intro');
            const screenApp = document.getElementById('screen-app');
            const btnStart = document.getElementById('btn-start');
            const btnBackHome = document.getElementById('btn-back-home');

            const dropdownBtn = document.getElementById('conic-dropdown-btn');
            const dropdownMenu = document.getElementById('conic-dropdown-menu');
            const dropdownArrow = document.getElementById('dropdown-arrow');
            const selectedConicLabel = document.getElementById('selected-conic-label');
            const conicIndicatorDot = document.getElementById('conic-indicator-dot');
            const planeAngleBadge = document.getElementById('plane-angle-badge');

            const formulaReducedBox = document.getElementById('formula-reduced-box');
            const formulaOriginBox = document.getElementById('formula-origin-box');
            const conicShortDesc = document.getElementById('conic-short-desc');
            const conicEccentricityTag = document.getElementById('conic-eccentricity-tag');
            const termsList = document.getElementById('terms-list');

            const sheetModal = document.getElementById('sheet-inspector-modal');
            const btnInspectSheet = document.getElementById('btn-inspect-sheet');
            const btnCloseSheet = document.getElementById('btn-close-sheet');
            const modalSheetTitle = document.getElementById('modal-sheet-title');
            const modalFormulaMini = document.getElementById('modal-formula-mini');
            const propButtonsContainer = document.getElementById('property-buttons-container');
            const btnShowAllProps = document.getElementById('btn-show-all-props');

            const tipsModal = document.getElementById('tips-modal');
            const btnTips = document.getElementById('btn-tips');
            const btnCloseTips = document.getElementById('btn-close-tips');
            const btnOkTips = document.getElementById('btn-ok-tips');

            // Inicializa Motor 3D e Visualizador 2D
            const engine3D = new Conic3DEngine('three-canvas', 'canvas-3d-wrapper', () => {
                openSheetInspector();
            });
            const viewer2D = new Conic2DSheetViewer('canvas-2d-sheet');

            // Função principal de atualização quando muda a cônica
            function updateConicSelection(conicKey) {
                selectedConic = conicKey;
                const data = CONICS_DATA[conicKey];

                // Atualiza cor tema dinâmica
                document.documentElement.style.setProperty('--accent-conic', data.colorHex);
                selectedConicLabel.textContent = data.name;
                conicIndicatorDot.style.backgroundColor = data.colorHex;
                planeAngleBadge.textContent = data.angleLabel;
                planeAngleBadge.style.color = data.colorHex;

                // Atualiza Quadro de Fórmulas
                formulaReducedBox.innerHTML = data.formulaReducedHTML;
                formulaOriginBox.innerHTML = data.formulaOriginHTML;
                conicShortDesc.textContent = data.shortDesc;
                conicEccentricityTag.textContent = data.eccentricity;

                // Atualiza Quadro de Termos
                termsList.innerHTML = data.terms.map(item => `
                    <li class="flex items-start gap-3 p-2.5 rounded-lg bg-slate-900/70 border border-slate-800/80">
                        <span class="mono-font font-bold px-2 py-0.5 rounded bg-slate-800 text-xs shrink-0" style="color: ${data.colorHex}">
                            ${item.symbol}
                        </span>
                        <span class="text-slate-300 text-xs sm:text-sm leading-snug">
                            → ${item.desc}
                        </span>
                    </li>
                `).join('');

                // Atualiza Cone 3D
                engine3D.setConic(conicKey);
            }

            // Abre a folha de corte ampliada no centro da tela (Modal 2D)
            function openSheetInspector() {
                const data = CONICS_DATA[selectedConic];
                modalSheetTitle.textContent = `Propriedades: ${data.title}`;
                modalFormulaMini.textContent = data.formulaMiniText;

                // Constrói botões de propriedades específicas
                propButtonsContainer.innerHTML = data.properties2D.map(prop => `
                    <button data-prop="${prop.id}" class="prop-filter-btn px-3 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2 transition-all cursor-pointer">
                        <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${prop.color}"></span>
                        <span>${prop.label}</span>
                    </button>
                `).join('');

                // Eventos para cada botão de propriedade
                document.querySelectorAll('.prop-filter-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const propId = btn.getAttribute('data-prop');
                        selectPropertyInModal(propId);
                    });
                });

                sheetModal.classList.remove('hidden');
                sheetModal.classList.add('flex');
                selectPropertyInModal('all');
            }

            function selectPropertyInModal(propId) {
                const data = CONICS_DATA[selectedConic];
                const detailTitle = document.getElementById('prop-detail-title');
                const detailDesc = document.getElementById('prop-detail-desc');
                const detailRel = document.getElementById('prop-detail-relation');
                const detailDot = document.getElementById('prop-detail-dot');

                // Destaca botão ativo
                document.querySelectorAll('.prop-filter-btn').forEach(btn => {
                    const isMatch = btn.getAttribute('data-prop') === propId;
                    btn.style.borderColor = isMatch ? data.colorHex : '';
                    btn.style.backgroundColor = isMatch ? 'rgba(30, 41, 59, 1)' : '';
                });

                if (propId === 'all') {
                    detailDot.style.backgroundColor = data.colorHex;
                    detailTitle.textContent = `Visão Geral — ${data.title}`;
                    detailDesc.textContent = data.shortDesc;
                    detailRel.textContent = `Equação: ${data.formulaMiniText}  |  Excentricidade: ${data.eccentricity}`;
                } else {
                    const prop = data.properties2D.find(p => p.id === propId);
                    if (prop) {
                        detailDot.style.backgroundColor = prop.color;
                        detailTitle.textContent = prop.label;
                        detailDesc.textContent = prop.desc;
                        detailRel.textContent = prop.relation;
                    }
                }

                // Renderiza canvas 2D após garantir que o modal está visível
                requestAnimationFrame(() => viewer2D.setState(selectedConic, propId));
            }

            // Navegação Tela 1 <-> Tela 2
            btnStart.addEventListener('click', () => {
                screenIntro.classList.remove('screen-active');
                screenIntro.classList.add('screen-hidden');
                screenApp.classList.remove('screen-hidden');
                screenApp.classList.add('screen-active');
                setTimeout(() => engine3D.resize(), 50);
            });

            btnBackHome.addEventListener('click', () => {
                screenApp.classList.remove('screen-active');
                screenApp.classList.add('screen-hidden');
                screenIntro.classList.remove('screen-hidden');
                screenIntro.classList.add('screen-active');
            });

            // Dropdown de cônicas
            dropdownBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = dropdownMenu.classList.contains('hidden');
                dropdownMenu.classList.toggle('hidden', !isHidden);
                dropdownArrow.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
            });

            document.querySelectorAll('.conic-option').forEach(opt => {
                opt.addEventListener('click', () => {
                    const conic = opt.getAttribute('data-conic');
                    updateConicSelection(conic);
                    dropdownMenu.classList.add('hidden');
                    dropdownArrow.style.transform = 'rotate(0deg)';
                });
            });

            window.addEventListener('click', () => {
                dropdownMenu.classList.add('hidden');
                dropdownArrow.style.transform = 'rotate(0deg)';
            });

            // Botão Resetar Ângulo 3D
            document.getElementById('btn-reset-camera').addEventListener('click', () => {
                engine3D.resetCamera();
            });

            // Eventos Modal Folha 2D
            btnInspectSheet.addEventListener('click', openSheetInspector);
            btnCloseSheet.addEventListener('click', () => {
                sheetModal.classList.add('hidden');
                sheetModal.classList.remove('flex');
            });
            btnShowAllProps.addEventListener('click', () => selectPropertyInModal('all'));
            sheetModal.addEventListener('click', (e) => {
                if (e.target === sheetModal) {
                    sheetModal.classList.add('hidden');
                    sheetModal.classList.remove('flex');
                }
            });

            // Eventos Modal Dicas
            btnTips.addEventListener('click', () => {
                tipsModal.classList.remove('hidden');
                tipsModal.classList.add('flex');
            });
            const closeTips = () => {
                tipsModal.classList.add('hidden');
                tipsModal.classList.remove('flex');
            };
            btnCloseTips.addEventListener('click', closeTips);
            btnOkTips.addEventListener('click', closeTips);
            tipsModal.addEventListener('click', (e) => {
                if (e.target === tipsModal) closeTips();
            });

            // Redimensionamento do canvas 2D quando o modal estiver aberto
            window.addEventListener('resize', () => {
                if (!sheetModal.classList.contains('hidden')) {
                    viewer2D.render();
                }
            });

            // Inicialização padrão com Círculo e início do loop 3D
            updateConicSelection('circulo');
            engine3D.animate();
        };