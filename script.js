 // Expanded Database mapping every coffee with custom color liquid layers (20 total)
        const coffeeDatabase = [
            // 1. BLACK COFFEE
            {
                name: "Espresso",
                category: "black",
                icon: "fa-mug-hot",
                summary: "Strong and bold concentrated shot.",
                desc: "The absolute pure essence of the coffee bean. Extracted by forcing near-boiling water through finely-ground beans under intense pressure.",
                bestFor: "Quick energy and focus",
                strength: "High (5/5)",
                layers: [
                    { name: "Espresso Extract", percent: "100%", color: "#321a0e", details: "Pure coffee solubles with robust, aromatic oils." }
                ]
            },
            {
                name: "Americano",
                category: "black",
                icon: "fa-mug-hot",
                summary: "Milder than espresso, smooth & easy.",
                desc: "Created by diluting a fresh shot of espresso with hot water, giving it a similar strength but entirely different taste profile than traditional drip coffee.",
                bestFor: "Those who want less intensity",
                strength: "Medium (3/5)",
                layers: [
                    { name: "Hot Water", percent: "70%", color: "#5a4538", details: "Purified hot water added to smooth out espresso bitter compounds." },
                    { name: "Espresso Shot", percent: "30%", color: "#321a0e", details: "Rich double shot forming the flavor baseline." }
                ]
            },
            {
                name: "Ristretto",
                category: "black",
                icon: "fa-mug-hot",
                summary: "Shorter, highly concentrated shot.",
                desc: "A very short shot of espresso. It is made with the normal amount of ground coffee but extracted with about half the amount of water, pulling only the sweetest notes.",
                bestFor: "A bold and intense taste",
                strength: "Extremely High (5/5)",
                layers: [
                    { name: "First-Extraction Ristretto", percent: "100%", color: "#211109", details: "Concentrated nectar avoiding late-stage extraction bitterness." }
                ]
            },
            {
                name: "Turkish Coffee",
                category: "black",
                icon: "fa-fire-burner",
                summary: "Traditional, unfiltered rich brew.",
                desc: "An ancient preparation method where powder-fine coffee grounds are boiled slowly inside a brass pot (Cezve), creating a dense, unfiltered cultural treasure.",
                bestFor: "Traditionalists and strong palates",
                strength: "High (5/5)",
                layers: [
                    { name: "Spiced Coffee Foam (Köpük)", percent: "15%", color: "#8c6239", details: "The highly valued velvety micro-foam holding rich spice aromatics." },
                    { name: "Unfiltered Brewed Coffee", percent: "70%", color: "#28150c", details: "Simmered coffee with water and dissolved cardamom/sugar." },
                    { name: "Silt & Fine Grounds", percent: "15%", color: "#110703", details: "Thick layer of fine sediment left to settle at the base of the cup." }
                ]
            },
            {
                name: "Lungo",
                category: "black",
                icon: "fa-mug-hot",
                summary: "A stretched, longer espresso pull.",
                desc: "The opposite of a Ristretto. It involves extraction for double the duration of a standard espresso, resulting in a more bitter, earthy, and highly caffeinated beverage.",
                bestFor: "A lingering finish",
                strength: "Medium-High (4/5)",
                layers: [
                    { name: "Stretched Coffee Extraction", percent: "100%", color: "#442818", details: "More water pushed through grounds, pulling late-stage bitter woody tones." }
                ]
            },

            // 2. MILK COFFEE
            {
                name: "Cappuccino",
                category: "milk",
                icon: "fa-mug-saucer",
                summary: "Balanced flavor with a creamy foam top.",
                desc: "An Italian classic prepared with equal parts double espresso, steamed milk, and rich micro-milk foam on top.",
                bestFor: "A classic creamy experience",
                strength: "Medium (3/5)",
                layers: [
                    { name: "Stiff Milk Foam", percent: "33%", color: "#fefefe", details: "Airy micro-foam whipped to lock in warmth." },
                    { name: "Steamed Milk", percent: "33%", color: "#f3e5d8", details: "Silky, sweet textured hot milk." },
                    { name: "Espresso Shot", percent: "34%", color: "#321a0e", details: "Bold espresso foundation." }
                ]
            },
            {
                name: "Latte",
                category: "milk",
                icon: "fa-mug-saucer",
                summary: "Smooth, mild, and velvety.",
                desc: "An espresso-based drink combined with a generous amount of steamed milk and a thin layer of micro-foam.",
                bestFor: "Those who prefer mild coffee",
                strength: "Mild (2/5)",
                layers: [
                    { name: "Thin Foam Layer", percent: "10%", color: "#fefefe", details: "Light micro-foam topping." },
                    { name: "Steamed Milk", percent: "70%", color: "#eedecb", details: "Heated, textured milk softening the espresso profile." },
                    { name: "Espresso Shot", percent: "20%", color: "#321a0e", details: "Core kick of extraction." }
                ]
            },
            {
                name: "Flat White",
                category: "milk",
                icon: "fa-mug-hot",
                summary: "Stronger than a latte, silky texture.",
                desc: "Originating in Australia, it blends a double shot of espresso with velvety micro-foam for a texture that's exceptionally smooth.",
                bestFor: "A stronger, velvety milk coffee",
                strength: "Medium-High (4/5)",
                layers: [
                    { name: "Micro-Foam", percent: "10%", color: "#fcf6f0", details: "Finer, tighter velvet bubbles." },
                    { name: "Silky Steamed Milk", percent: "60%", color: "#eedfcb", details: "Slightly sweeter texturized milk." },
                    { name: "Double Espresso", percent: "30%", color: "#28150c", details: "Concentrated double shot punch." }
                ]
            },
            {
                name: "Macchiato",
                category: "milk",
                icon: "fa-mug-hot",
                summary: "Espresso 'stained' with a spot of milk.",
                desc: "An espresso shot literally marked ('stained' in Italian) with a tiny dollop of warm, textured milk foam to take the edge off the dark roast.",
                bestFor: "Espresso taste with a hint of cream",
                strength: "High (4/5)",
                layers: [
                    { name: "Micro-milk Foam Spot", percent: "15%", color: "#ffffff", details: "A sweet marker of frothed milk on top." },
                    { name: "Rich Espresso Shot", percent: "85%", color: "#321a0e", details: "Strong base of high-pressure coffee extraction." }
                ]
            },
            {
                name: "Café au Lait",
                category: "milk",
                icon: "fa-mug-saucer",
                summary: "Classic French-style breakfast coffee.",
                desc: "A French staple utilizing strong freshly brewed dark drip coffee (often chicory blend) combined with equal parts of warm, non-foamed milk.",
                bestFor: "Comforting European mornings",
                strength: "Mild-Medium (2.5/5)",
                layers: [
                    { name: "Warm Scalded Milk", percent: "50%", color: "#f5e2cc", details: "Smooth, sweet milk with no air bubbles added." },
                    { name: "Dark French Brew", percent: "50%", color: "#422211", details: "Strong, deep filter drip coffee." }
                ]
            },

            // 3. ICED COFFEE
            {
                name: "Cold Brew",
                category: "iced",
                icon: "fa-snowflake",
                summary: "Steeped 12-24 hours, naturally sweet.",
                desc: "Ground coffee steeped in cold water for an extended period, producing a highly concentrated, incredibly smooth, and low-acid brew.",
                bestFor: "Smooth and refreshing taste",
                strength: "High (4/5)",
                layers: [
                    { name: "Slow Iced Infusion", percent: "100%", color: "#1c0d06", details: "Steeped cold, capturing high caffeine and sweet natural tones." }
                ]
            },
            {
                name: "Affogato",
                category: "iced",
                icon: "fa-ice-cream",
                summary: "Espresso poured over creamy ice cream.",
                desc: "An Italian coffee-based dessert. It is created by taking a single scoop of rich vanilla bean gelato or ice cream and 'drowning' it with a hot shot of espresso.",
                bestFor: "Dessert lovers",
                strength: "Medium (3/5)",
                layers: [
                    { name: "Hot Espresso Pour", percent: "40%", color: "#422111", details: "Rich hot shot slowly melting the base." },
                    { name: "Vanilla Bean Gelato", percent: "60%", color: "#fffbeb", details: "Creamy, dense frozen gelato core." }
                ]
            },
            {
                name: "Vietnamese Iced Coffee",
                category: "iced",
                icon: "fa-glass-water",
                summary: "Sweet condensed milk shaken with ice.",
                desc: "Made by slow-dripping strong dark robusta beans through a metal Phin filter straight onto sweet condensed milk, served over packed crushed ice.",
                bestFor: "Sweet, strong and cooling dynamic",
                strength: "High (4/5)",
                layers: [
                    { name: "Chilled Strong Robusta", percent: "50%", color: "#2d160b", details: "Dark, deeply bitter coffee dripping to balance the sweet milk." },
                    { name: "Crushed Ice Matrix", percent: "30%", color: "#b9dbe3", details: "Packed ice blocks providing clean cooling dilution." },
                    { name: "Sweet Condensed Milk", percent: "20%", color: "#fff6e0", details: "Thick, syrupy and sugary foundation base." }
                ]
            },

            // 4. SPECIALTY / TRADITIONAL
            {
                name: "Irish Coffee",
                category: "specialty",
                icon: "fa-glass-water",
                summary: "Warm, robust, and alcoholic.",
                desc: "A hot, comforting cocktail consisting of robust coffee, Irish whiskey, and sugar, stirred elegantly and topped with thick, fresh whipped cream.",
                bestFor: "Cozy and warm evenings",
                strength: "High (4/5)",
                layers: [
                    { name: "Float Cold Cream", percent: "20%", color: "#ffffff", details: "Chilled heavy cream floated on top of the warmth." },
                    { name: "Hot Black Coffee", percent: "60%", color: "#2d160b", details: "Freshly brewed hot black roast." },
                    { name: "Irish Whiskey & Sugar", percent: "20%", color: "#a55e2d", details: "Premium single malt mixed with brown sugar." }
                ]
            },
            {
                name: "Cortado",
                category: "specialty",
                icon: "fa-glass-water",
                summary: "Perfect 1:1 balance of espresso & milk.",
                desc: "Originating in Spain, the espresso is cut perfectly with an equal amount of warm, silky steamed milk to reduce acidity while maintaining strength.",
                bestFor: "A perfect flavor balance",
                strength: "Medium-High (4/5)",
                layers: [
                    { name: "Warm Steamed Milk", percent: "50%", color: "#eadeca", details: "Non-aerated warm milk cutting down extraction bite." },
                    { name: "Espresso Shot", percent: "50%", color: "#321a0e", details: "Pure, high-pressure espresso base." }
                ]
            },
            {
                name: "Café de Olla",
                category: "specialty",
                icon: "fa-mug-hot",
                summary: "Mexican clay-pot spiced coffee.",
                desc: "Traditional Mexican coffee brewed in an earthen clay pot. The clay imparts a subtle mineral flavor, enhanced with raw piloncillo sugar, cinnamon sticks, and star anise.",
                bestFor: "Fragrant spiced complexity",
                strength: "Medium-High (4/5)",
                layers: [
                    { name: "Spiced Clay Infusion", percent: "100%", color: "#4f2b18", details: "Traditional grounds boiled with cinnamon rods, anise seed, and dark unrefined brown cane sugar." }
                ]
            },
            {
                name: "Viennese Melange",
                category: "specialty",
                icon: "fa-mug-saucer",
                summary: "Austria's elegant coffeehouse favorite.",
                desc: "A beloved classic of Viennese coffee house culture. Similar to a cappuccino, but made using milder coffee and topped with whipped cream instead of dry milk foam.",
                bestFor: "Classic European sophistication",
                strength: "Medium (3/5)",
                layers: [
                    { name: "Whipped Cream (Schlagobers)", percent: "25%", color: "#fbfcf6", details: "Rich, cold whipped cream dusted with cocoa." },
                    { name: "Steamed Foam Milk", percent: "45%", color: "#eaddcc", details: "Smooth, lightly steamed milk." },
                    { name: "Single Mild Espresso", percent: "30%", color: "#3d2214", details: "Mildly extracted arabica coffee bean base." }
                ]
            },

            // 5. VIRAL TRENDS
            {
                name: "Dalgona Coffee",
                category: "viral",
                icon: "fa-wand-magic-sparkles",
                summary: "Globally viral whipped sweet coffee cream.",
                desc: "The ultra-viral whipped sensation that swept social media. Instant coffee, sugar, and hot water are whisked vigorously until forming an airy, sweet cloud.",
                bestFor: "Aesthetic, sugary social media creations",
                strength: "Mild-Medium (2/5)",
                layers: [
                    { name: "Whipped Coffee Cream", percent: "40%", color: "#b0855c", details: "Fluffy emulsification of whipped coffee, sugar, and hot water." },
                    { name: "Chilled Milk Base", percent: "50%", color: "#fafbf9", details: "Ice cold whole milk to cut the sweet foam." },
                    { name: "Dense Sweetener", percent: "10%", color: "#eedecb", details: "Faded brown sugar syrup settling at the bottom." }
                ]
            },
            {
                name: "Espresso Orange Tonic",
                category: "viral",
                icon: "fa-glass-water",
                summary: "Bubbly tonic with citrus and espresso float.",
                desc: "A highly shareable specialty café standard. Sweet-acidic orange juice balanced by tonic and floated with espresso.",
                bestFor: "A refreshing, citrusy summer afternoon hit",
                strength: "Medium (3/5)",
                layers: [
                    { name: "Espresso Shot Float", percent: "30%", color: "#321a0e", details: "Fresh double shot floating gently on top." },
                    { name: "Chilled Tonic Water", percent: "40%", color: "#e2f2f5", details: "Bubbly, bittersweet carbonation." },
                    { name: "Citrus Orange Base", percent: "30%", color: "#ffa500", details: "Tangy orange juice to sweeten and cut the bitterness." }
                ]
            },
            {
                name: "Mushroom Adaptogen",
                category: "viral",
                icon: "fa-seedling",
                summary: "Clean caffeine blended with functional fungi.",
                desc: "The modern biohacker's wellness standard. Clean caffeine blended with adaptogenic Lion's Mane, Cordyceps, and Chaga to boost mental clarity.",
                bestFor: "Clean energy, wellness, and focus",
                strength: "Medium (3/5)",
                layers: [
                    { name: "Creamy Oat Milk Foam", percent: "20%", color: "#fdfbfa", details: "Poured velvety oat milk." },
                    { name: "Chaga & Lion's Mane Extract", percent: "30%", color: "#4f311c", details: "Earthy, nutrient-dense functional adaptogens." },
                    { name: "Organic Dark Arabica", percent: "50%", color: "#1c0d06", details: "Rich organic base extraction." }
                ]
            }
        ];

        // Render Cards dynamically
        const grid = document.getElementById('coffee-grid');
        
        function renderCards(filter = 'all') {
            grid.innerHTML = '';
            const filtered = filter === 'all' ? coffeeDatabase : coffeeDatabase.filter(c => c.category === filter);
            
            filtered.forEach((coffee, index) => {
                const card = document.createElement('div');
                card.className = `coffee-card glass p-6 rounded-3xl cursor-pointer hover:border-[#c89666]/50 transition duration-300`;
                card.style = `animation: fadeInUp 0.5s ease forwards; animation-delay: ${index * 30}ms;`;
                card.onclick = () => openModal(coffee);
                
                card.innerHTML = `
                    <div class="w-12 h-12 bg-[#c89666]/10 text-[#c89666] rounded-2xl flex items-center justify-center text-xl mb-5">
                        <i class="fa-solid ${coffee.icon}"></i>
                    </div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-[#c89666] block mb-1">${coffee.category}</span>
                    <h3 class="serif text-xl font-bold mb-2 text-white">${coffee.name}</h3>
                    <p class="text-gray-400 text-xs leading-relaxed mb-4">${coffee.summary}</p>
                    <div class="flex justify-between items-center text-[10px] font-semibold text-gray-400 border-t border-white/5 pt-3">
                        <span>STRENGTH: ${coffee.strength}</span>
                        <span class="text-[#c89666] font-bold">VIEW ANATOMY &rarr;</span>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // Tab Filter Logic
        function filterCoffee(category) {
            const buttons = document.querySelectorAll('.tab-btn');
            buttons.forEach(btn => {
                btn.classList.remove('bg-[#c89666]', 'text-[#0c0604]');
                btn.classList.add('bg-[#1c110d]', 'text-gray-300', 'border-[#c89666]/10');
            });
            
            event.target.classList.add('bg-[#c89666]', 'text-[#0c0604]');
            event.target.classList.remove('bg-[#1c110d]', 'text-gray-300', 'border-[#c89666]/10');
            
            renderCards(category);
        }

        // Dynamic Dual Modal Controller
        const modal = document.getElementById('detail-modal');
        const modalVisualCup = document.getElementById('modal-visual-cup');
        const modalTextPane = document.getElementById('modal-text-pane');

        function openModal(coffee) {
            // 1. Generate Interactive CSS Layers for Left Pane
            modalVisualCup.innerHTML = '';
            coffee.layers.forEach((layer, idx) => {
                const layerDiv = document.createElement('div');
                layerDiv.className = `w-full cursor-pointer opacity-90 hover:opacity-100 transition-all duration-300 flex items-center justify-center border-b border-black/10 last:border-b-0 last:rounded-b-[2.2rem]`;
                layerDiv.style.height = layer.percent;
                layerDiv.style.backgroundColor = layer.color;
                layerDiv.id = `layer-item-${idx}`;
                
                // Add event listeners for hovering
                layerDiv.onmouseenter = () => highlightLayerItem(idx, layer.color);
                layerDiv.onmouseleave = () => resetLayerHighlight();
                
                layerDiv.innerHTML = `
                    <span class="text-[9px] font-bold text-white tracking-widest drop-shadow-md text-center px-2 select-none">${layer.name.toUpperCase()} (${layer.percent})</span>
                `;
                modalVisualCup.appendChild(layerDiv);
            });

            // 2. Generate detailed Recipe Breakdown for Right Pane
            let recipeHTML = `
                <div class="flex items-center gap-4">
                    <div class="w-14 h-14 bg-[#c89666]/10 text-[#c89666] rounded-2xl flex items-center justify-center text-2xl">
                        <i class="fa-solid ${coffee.icon}"></i>
                    </div>
                    <div>
                        <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c89666] block">${coffee.category} Anatomy</span>
                        <h2 class="serif text-4xl font-extrabold text-white">${coffee.name}</h2>
                    </div>
                </div>
                <p class="text-gray-300 text-sm leading-relaxed">${coffee.desc}</p>
                
                <hr class="border-[#c89666]/10">
                
                <div class="space-y-3">
                    <h4 class="text-xs font-bold uppercase text-gray-400 tracking-wider">Layer Breakdown:</h4>
                    <div class="space-y-2">
            `;

            coffee.layers.forEach((layer, idx) => {
                recipeHTML += `
                    <div id="layer-card-${idx}" class="p-3 bg-white/5 rounded-xl border border-white/5 flex gap-4 transition-all duration-300">
                        <div class="w-4 h-4 rounded-full mt-0.5 shrink-0" style="background-color: ${layer.color}"></div>
                        <div>
                            <h5 class="text-xs font-bold text-white">${layer.name} <span class="text-[#c89666] ml-1">(${layer.percent})</span></h5>
                            <p class="text-gray-400 text-xs mt-1 leading-relaxed">${layer.details}</p>
                        </div>
                    </div>
                `;
            });

            recipeHTML += `
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 mt-4">
                    <div>
                        <span class="text-[10px] text-gray-500 uppercase tracking-wider block">Best Setting</span>
                        <span class="text-[#c89666] text-xs font-bold mt-1 inline-block"><i class="fa-solid fa-star text-[10px] mr-1"></i> ${coffee.bestFor}</span>
                    </div>
                    <div>
                        <span class="text-[10px] text-gray-500 uppercase tracking-wider block">Intensity Strength</span>
                        <span class="text-white text-xs font-bold mt-1 inline-block">${coffee.strength}</span>
                    </div>
                </div>
            `;

            modalTextPane.innerHTML = recipeHTML;

            // Open Modal
            modal.classList.remove('opacity-0', 'pointer-events-none');
            modal.firstElementChild.classList.remove('scale-95');
            modal.firstElementChild.classList.add('scale-100');
        }

        function highlightLayerItem(index, color) {
            // Fade other layers out & shine hovered layer
            const allLayers = modalVisualCup.children;
            for (let i = 0; i < allLayers.length; i++) {
                if (i !== index) {
                    allLayers[i].style.opacity = '0.25';
                } else {
                    allLayers[i].style.opacity = '1';
                    allLayers[i].style.boxShadow = `inset 0 0 20px ${color}`;
                }
            }
            // Highlight matching recipe text card
            const activeCard = document.getElementById(`layer-card-${index}`);
            if (activeCard) {
                activeCard.classList.add('border-[#c89666]/50', 'bg-white/10', 'scale-[1.02]');
            }
        }

        function resetLayerHighlight() {
            const allLayers = modalVisualCup.children;
            for (let i = 0; i < allLayers.length; i++) {
                allLayers[i].style.opacity = '0.9';
                allLayers[i].style.boxShadow = 'none';
                
                const card = document.getElementById(`layer-card-${i}`);
                if (card) {
                    card.className = "p-3 bg-white/5 rounded-xl border border-white/5 flex gap-4 transition-all duration-300";
                }
            }
        }

        function closeModal() {
            modal.classList.add('opacity-0', 'pointer-events-none');
            modal.firstElementChild.classList.add('scale-95');
            modal.firstElementChild.classList.remove('scale-100');
        }

        modal.addEventListener('click', (e) => {
            if(e.target === modal) closeModal();
        });

        // Scroll Animations setup
        function reveal() {
            const reveals = document.querySelectorAll(".reveal");
            reveals.forEach((element) => {
                const windowHeight = window.innerHeight;
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 100;
                if (elementTop < windowHeight - elementVisible) {
                    element.classList.add("active");
                }
            });
        }

        window.addEventListener("scroll", reveal);
        window.addEventListener("DOMContentLoaded", () => {
            renderCards('all');
            reveal();
        });