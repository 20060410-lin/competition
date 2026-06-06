class PaintingRemakeApp {
    constructor() {
        this.currentPage = 'welcome';
        this.selectedPainting = null;
        this.selectedBackground = null;
        this.stickers = [];
        this.history = [];
        this.historyIndex = -1;
        this.maxHistorySize = 50;
        this.draggingSticker = null;
        this.selectedStickerIndex = null;
        this.dragOffset = { x: 0, y: 0 };
        this.canvas = null;
        this.ctx = null;
        this.soundEnabled = true;
        this.audioContext = null;

        this.paintings = {
            'mona-lisa': {
                name: '蒙娜丽莎',
                image: 'assets/paintings/蒙娜丽莎大.png',
                defaultPlacement: {
                    'sunglasses': { x: 0.5, y: 0.4, scale: 0.3, rotation: 0 },
                    'cap-white': { x: 0.5, y: 0.25, scale: 0.35, rotation: 0 },
                    'cap-black': { x: 0.5, y: 0.25, scale: 0.35, rotation: 0 },
                    'headphone': { x: 0.5, y: 0.35, scale: 0.4, rotation: 0 }
                }
            },
            'scream': {
                name: '呐喊',
                image: 'assets/paintings/呐喊大.png',
                defaultPlacement: {
                    'sunglasses': { x: 0.5, y: 0.45, scale: 0.3, rotation: 0 },
                    'headphone': { x: 0.5, y: 0.35, scale: 0.35, rotation: 0 }
                }
            },
            'pearl': {
                name: '戴珍珠耳环的少女',
                image: 'assets/paintings/戴珍珠耳环的少女小.png',
                defaultPlacement: {
                    'sunglasses': { x: 0.5, y: 0.4, scale: 0.3, rotation: 0 },
                    'cap-white': { x: 0.5, y: 0.25, scale: 0.35, rotation: 0 },
                    'cap-black': { x: 0.5, y: 0.25, scale: 0.35, rotation: 0 },
                    'headphone': { x: 0.5, y: 0.35, scale: 0.4, rotation: 0 }
                }
            },
            'van-gogh': {
                name: '梵高自画像',
                image: 'assets/paintings/梵高大.png',
                defaultPlacement: {
                    'sunglasses': { x: 0.5, y: 0.45, scale: 0.3, rotation: 0 },
                    'cap-white': { x: 0.5, y: 0.2, scale: 0.35, rotation: 0 },
                    'cap-black': { x: 0.5, y: 0.2, scale: 0.35, rotation: 0 },
                    'headphone': { x: 0.5, y: 0.35, scale: 0.4, rotation: 0 }
                }
            },
            'pearl-big': {
                name: '珍珠少女',
                image: 'assets/paintings/珍珠少女大.png',
                defaultPlacement: {
                    'sunglasses': { x: 0.5, y: 0.4, scale: 0.3, rotation: 0 },
                    'cap-white': { x: 0.5, y: 0.25, scale: 0.35, rotation: 0 },
                    'cap-black': { x: 0.5, y: 0.25, scale: 0.35, rotation: 0 },
                    'headphone': { x: 0.5, y: 0.35, scale: 0.4, rotation: 0 }
                }
            }
        };

        // 评价和评语数据
        this.evaluations = {
            comments: [
                "这是一件非凡的艺术作品！融合了传统与现代的完美结合！",
                "你的创意令人眼前一亮！经典与潮流的碰撞太精彩了！",
                "这是我见过最有创意的改造！艺术天赋满分！",
                "太有趣了！你的想象力让这幅画重获新生！",
                "完美的创意执行！每一个贴纸都恰到好处！",
                "这绝对是一件值得收藏的艺术品！",
                "你的改造让经典名画焕发了全新的活力！",
                "创意无限，惊喜不断！这就是艺术的魅力！",
                "太有想法了！我要给你的创意打满分！",
                "这是传统与现代的完美对话！"
            ],
            conclusions: [
                "你的创意令人赞叹！继续保持你的艺术天赋！",
                "期待看到你更多的创意作品！",
                "艺术因你而更加精彩！",
                "你的想象力是世界上最宝贵的财富！",
                "继续创作，你就是下一个艺术大师！",
                "用你的创意改变世界吧！",
                "艺术的未来就靠你这样的创意人才！",
                "你的创意潜力无限！",
                "这只是开始，未来会有更多精彩！",
                "保持热爱，奔赴山海！"
            ]
        };

        this.stickersData = {
            accessory: {
                'sunglasses': { name: '墨镜', image: 'assets/accessories/墨镜.png' },
                'colorful-sunglasses1': { name: '彩色墨镜1', image: 'assets/accessories/彩色墨镜1.png' },
                'colorful-sunglasses2': { name: '彩色墨镜2', image: 'assets/accessories/彩色墨镜2.png' },
                'headphone': { name: '耳机', image: 'assets/accessories/头戴式耳机.png' },
                'tea1': { name: '奶茶1', image: 'assets/accessories/奶茶1.png' },
                'tea2': { name: '奶茶2', image: 'assets/accessories/奶茶2.png' },
                'cap-white': { name: '白帽', image: 'assets/accessories/棒球帽白.png' },
                'cap-black': { name: '黑帽', image: 'assets/accessories/棒球帽黑.png' }
            },
            emoji: {
                '100': { name: '100分', image: 'assets/emoji/100分.png' },
                'kiss': { name: '亲', image: 'assets/emoji/亲.png' },
                'cool-smile': { name: '墨镜笑脸', image: 'assets/emoji/墨镜笑脸.png' },
                'thumb': { name: '大拇指', image: 'assets/emoji/大拇指.png' },
                'happy': { name: '开心', image: 'assets/emoji/开心.png' },
                'star': { name: '星星', image: 'assets/emoji/星星.png' },
                'sweat': { name: '汗水', image: 'assets/emoji/汗水.png' },
                'fire': { name: '火焰', image: 'assets/emoji/火焰.png' },
                'heart1': { name: '爱心', image: 'assets/emoji/爱心1.png' },
                'heart2': { name: '爱心2', image: 'assets/emoji/爱心2.png' },
                'heart-smile': { name: '爱心笑脸', image: 'assets/emoji/爱心笑脸.png' },
                'dog': { name: '狗头', image: 'assets/emoji/狗头.png' }
            },
            text: {
                'master-silent': { name: '大师看了都沉默', image: 'assets/texts/大师看了都沉默.png' },
                'master-level': { name: '大师级操作', image: 'assets/texts/大师级操作.png' },
                'renaissance': { name: '文艺复兴', image: 'assets/texts/文艺复兴.png' },
                'trendy': { name: '潮到风湿', image: 'assets/texts/潮到风湿.png' },
                'god-work': { name: '神作', image: 'assets/texts/神作.png' },
                'art-top': { name: '艺术界顶流', image: 'assets/texts/艺术界顶流.png' },
                'canva1': { name: '这很Canva', image: 'assets/texts/这很Canva.png' },
                'canva2': { name: '这很Canva2', image: 'assets/texts/这很Canva2.png' }
            }
        };

        this.init();
    }

    setupCompletePageListeners() {
        // 使用事件委托，确保按钮总是可点击
        const self = this;
        
        // 先移除可能存在的旧事件监听器
        document.removeEventListener('click', this.completePageClickHandler);
        
        // 定义点击处理函数
        this.completePageClickHandler = function(e) {
            const downloadBtn = document.getElementById('download-result-btn');
            const recreateBtn = document.getElementById('recreate-btn');
            
            if (downloadBtn && downloadBtn.contains(e.target)) {
                e.stopPropagation();
                e.preventDefault();
                self.playSound('click');
                self.downloadResultImage();
            } else if (recreateBtn && recreateBtn.contains(e.target)) {
                e.stopPropagation();
                e.preventDefault();
                self.playSound('click');
                self.recreate();
            }
        };
        
        // 添加事件监听器
        document.addEventListener('click', this.completePageClickHandler);
    }

    init() {
        this.canvas = document.getElementById('main-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.setupEventListeners();
        this.setupCompletePageListeners();
        this.loadDefaultPainting();
        this.createParticles();
        this.createCompleteParticles();
        this.initAudio();
    }

    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Audio not supported');
        }
    }

    playSound(type) {
        if (!this.soundEnabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        switch(type) {
            case 'click':
                oscillator.frequency.value = 800;
                gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.1);
                break;
            case 'add':
                oscillator.frequency.value = 523;
                gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.2);
                break;
            case 'delete':
                oscillator.frequency.value = 300;
                gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.15);
                break;
            case 'save':
                oscillator.frequency.value = 1047;
                gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.3);
                break;
        }
    }

    createParticles() {
        const container = document.getElementById('particles-container');
        if (!container) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 4) + 's';
            container.appendChild(particle);
        }
    }

    createCompleteParticles() {
        const container = document.getElementById('complete-particles');
        if (!container) return;

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 4) + 's';
            // 使用金色调的粒子
            particle.style.background = i % 3 === 0 ? '#F97316' : i % 3 === 1 ? '#F59E0B' : 'linear-gradient(135deg, #7B2FF7 0%, #60A5FA 100%)';
            container.appendChild(particle);
        }
    }

    setupEventListeners() {
        document.getElementById('start-btn').addEventListener('click', () => {
            this.playSound('click');
            this.showPage('create');
        });

        document.getElementById('back-btn').addEventListener('click', () => {
            this.playSound('click');
            this.showPage('welcome');
        });

        document.querySelectorAll('.painting-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.playSound('click');
                const paintingId = e.currentTarget.dataset.painting;
                this.selectPainting(paintingId);
            });
        });

        this.setupTabListeners();

        document.querySelectorAll('.bg-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.playSound('click');
                const bgId = e.currentTarget.dataset.bg;
                this.selectBackground(bgId);
            });
        });

        document.getElementById('undo-btn').addEventListener('click', () => {
            this.playSound('click');
            this.undo();
        });

        document.getElementById('redo-btn').addEventListener('click', () => {
            this.playSound('click');
            this.redo();
        });

        document.getElementById('clear-btn').addEventListener('click', () => {
            this.playSound('click');
            this.clearStickers();
        });

        document.getElementById('sound-toggle').addEventListener('click', () => {
            this.toggleSound();
        });

        document.getElementById('save-btn').addEventListener('click', () => {
            this.saveImage();
        });

        document.getElementById('share-btn').addEventListener('click', () => {
            this.shareImage();
        });

        // 完成创作按钮
        document.getElementById('complete-btn').addEventListener('click', () => {
            this.completeCreation();
        });

        this.setupDragListeners();
        this.setupEditorListeners();

        document.addEventListener('click', (e) => {
            // 只有在create页面时才处理取消选中
            if (this.currentPage === 'create' && 
                !e.target.closest('.sticker-item-draggable') && 
                !e.target.closest('.sticker-editor')) {
                this.deselectSticker();
            }
        });
    }

    setupTabListeners() {
        document.querySelectorAll('.panel-tabs .tab-btn, .panel-tabs-mobile .tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.playSound('click');
                const tab = e.currentTarget.dataset.tab;
                const parent = e.currentTarget.closest('.sticker-panel, .sticker-panel-mobile');
                this.switchTab(tab, parent);
            });
        });

        document.querySelectorAll('.sticker-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const stickerId = e.currentTarget.dataset.sticker;
                const stickerType = e.currentTarget.dataset.type;
                this.addSticker(stickerId, stickerType);
            });
        });

        // 设置背景选择监听器
        document.querySelectorAll('.bg-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.playSound('click');
                const bgId = e.currentTarget.dataset.bg;
                this.selectBackground(bgId);
            });
        });
    }

    setupEditorListeners() {
        document.getElementById('close-editor').addEventListener('click', () => {
            this.playSound('click');
            this.deselectSticker();
        });

        document.getElementById('scale-slider').addEventListener('input', (e) => {
            if (this.selectedStickerIndex !== null) {
                this.stickers[this.selectedStickerIndex].scale = parseFloat(e.target.value);
                this.renderStickers();
            }
        });

        document.getElementById('rotate-slider').addEventListener('input', (e) => {
            if (this.selectedStickerIndex !== null) {
                this.stickers[this.selectedStickerIndex].rotation = parseFloat(e.target.value);
                this.renderStickers();
            }
        });

        document.getElementById('opacity-slider').addEventListener('input', (e) => {
            if (this.selectedStickerIndex !== null) {
                this.stickers[this.selectedStickerIndex].opacity = parseFloat(e.target.value);
                this.renderStickers();
            }
        });

        document.getElementById('layer-up').addEventListener('click', () => {
            this.playSound('click');
            this.moveLayer(1);
        });

        document.getElementById('layer-down').addEventListener('click', () => {
            this.playSound('click');
            this.moveLayer(-1);
        });

        document.getElementById('delete-sticker').addEventListener('click', () => {
            this.playSound('delete');
            this.deleteSticker();
        });
    }

    setupDragListeners() {
        const stickerLayer = document.getElementById('sticker-layer');

        stickerLayer.addEventListener('mousedown', (e) => {
            this.handleDragStart(e);
        });

        stickerLayer.addEventListener('mousemove', (e) => {
            this.handleDragMove(e);
        });

        stickerLayer.addEventListener('mouseup', (e) => {
            this.handleDragEnd(e);
        });

        stickerLayer.addEventListener('mouseleave', (e) => {
            this.handleDragEnd(e);
        });

        stickerLayer.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.handleDragStart(e.touches[0]);
        }, { passive: false });

        stickerLayer.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.handleDragMove(e.touches[0]);
        }, { passive: false });

        stickerLayer.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.handleDragEnd(e);
        }, { passive: false });
    }

    showPage(pageName) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        document.getElementById(`${pageName}-page`).classList.add('active');
        this.currentPage = pageName;

        if (pageName === 'create') {
            this.renderCanvas();
        } else if (pageName === 'complete') {
            // 重新绑定完成页面按钮事件
            this.setupCompletePageListeners();
        }
    }

    loadDefaultPainting() {
        this.selectPainting('mona-lisa');
    }

    selectPainting(paintingId) {
        this.selectedPainting = paintingId;

        document.querySelectorAll('.painting-card').forEach(card => {
            card.classList.remove('active');
        });

        document.querySelector(`.painting-card[data-painting="${paintingId}"]`).classList.add('active');

        this.renderCanvas();
        this.showToast(`已选择 ${this.paintings[paintingId].name}`);
    }

    selectBackground(bgId) {
        this.selectedBackground = bgId === 'none' ? null : bgId;

        document.querySelectorAll('.bg-card').forEach(card => {
            card.classList.remove('active');
        });

        document.querySelector(`.bg-card[data-bg="${bgId}"]`).classList.add('active');

        this.renderCanvas();
    }

    switchTab(tabName, parent) {
        const tabs = parent.querySelectorAll('.tab-btn');
        const contents = parent.querySelectorAll('.tab-content');

        tabs.forEach(btn => {
            btn.classList.remove('active');
        });

        contents.forEach(content => {
            content.classList.remove('active');
        });

        parent.querySelector(`.tab-btn[data-tab="${tabName}"]`).classList.add('active');
        const contentId = parent.classList.contains('sticker-panel-mobile') ? `${tabName}-tab-mobile` : `${tabName}-tab`;
        document.getElementById(contentId).classList.add('active');
    }

    addSticker(stickerId, stickerType) {
        this.playSound('add');
        
        const stickerData = this.stickersData[stickerType]?.[stickerId];
        if (!stickerData) return;

        const canvasContainer = document.getElementById('canvas-container');
        const canvasRect = this.canvas.getBoundingClientRect();

        let x, y;
        let scale = 1;
        let rotation = 0;

        if (this.selectedPainting && this.paintings[this.selectedPainting].defaultPlacement?.[stickerId]) {
            const placement = this.paintings[this.selectedPainting].defaultPlacement[stickerId];
            x = canvasRect.width * placement.x;
            y = canvasRect.height * placement.y;
            scale = placement.scale;
            rotation = placement.rotation;
        } else {
            x = canvasRect.width / 2;
            y = canvasRect.height / 2;
        }

        const sticker = {
            id: `${stickerId}-${Date.now()}`,
            type: stickerType,
            stickerId: stickerId,
            name: stickerData.name,
            image: stickerData.image,
            x: x,
            y: y,
            width: 100,
            height: 100,
            scale: scale,
            rotation: rotation,
            opacity: 1,
            zIndex: this.stickers.length
        };

        this.stickers.push(sticker);
        this.saveHistory();
        this.renderStickers();
        this.selectSticker(this.stickers.length - 1);
        this.showToast(`已添加 ${stickerData.name}`);
    }

    renderCanvas() {
        if (!this.selectedPainting) return;

        const paintingData = this.paintings[this.selectedPainting];
        const img = new Image();

        img.onload = () => {
            const maxWidth = window.innerWidth * 0.9;
            const maxHeight = (window.innerHeight - 240) * 0.9;

            let width = img.width;
            let height = img.height;

            if (width > maxWidth) {
                height = height * (maxWidth / width);
                width = maxWidth;
            }

            if (height > maxHeight) {
                width = width * (maxHeight / height);
                height = maxHeight;
            }

            this.canvas.width = width;
            this.canvas.height = height;

            if (this.selectedBackground) {
                const bgImg = new Image();
                bgImg.onload = () => {
                    this.ctx.drawImage(bgImg, 0, 0, width, height);
                    this.ctx.drawImage(img, 0, 0, width, height);
                };
                bgImg.src = 'assets/backgrounds/p1-p10.jpg';
            } else {
                this.ctx.drawImage(img, 0, 0, width, height);
            }
        };

        img.src = paintingData.image;
    }

    renderStickers() {
        const stickerLayer = document.getElementById('sticker-layer');
        stickerLayer.innerHTML = '';

        const sortedStickers = [...this.stickers].sort((a, b) => a.zIndex - b.zIndex);

        sortedStickers.forEach((sticker, idx) => {
            const originalIndex = this.stickers.findIndex(s => s.id === sticker.id);
            const stickerEl = document.createElement('div');
            stickerEl.className = 'sticker-item-draggable';
            stickerEl.dataset.stickerIndex = originalIndex;
            stickerEl.style.left = `${sticker.x - (sticker.width * sticker.scale) / 2}px`;
            stickerEl.style.top = `${sticker.y - (sticker.height * sticker.scale) / 2}px`;
            stickerEl.style.width = `${sticker.width * sticker.scale}px`;
            stickerEl.style.height = `${sticker.height * sticker.scale}px`;
            stickerEl.style.transform = `rotate(${sticker.rotation}deg)`;
            stickerEl.style.zIndex = sticker.zIndex;
            stickerEl.style.opacity = sticker.opacity || 1;

            if (originalIndex === this.selectedStickerIndex) {
                stickerEl.classList.add('selected');
            }

            const img = document.createElement('img');
            img.src = sticker.image;
            img.alt = sticker.name;
            img.draggable = false;

            stickerEl.appendChild(img);
            stickerLayer.appendChild(stickerEl);
        });
    }

    selectSticker(index) {
        this.selectedStickerIndex = index;
        
        const editor = document.getElementById('sticker-editor');
        editor.classList.add('visible');

        const sticker = this.stickers[index];
        if (sticker) {
            document.getElementById('scale-slider').value = sticker.scale;
            document.getElementById('rotate-slider').value = sticker.rotation;
            document.getElementById('opacity-slider').value = sticker.opacity || 1;
        }

        this.renderStickers();
    }

    deselectSticker() {
        this.selectedStickerIndex = null;
        document.getElementById('sticker-editor').classList.remove('visible');
        this.renderStickers();
    }

    handleDragStart(e) {
        const target = e.target.closest('.sticker-item-draggable');
        if (!target) return;

        const index = parseInt(target.dataset.stickerIndex);
        this.draggingSticker = index;
        this.selectSticker(index);

        const canvasContainer = document.getElementById('canvas-container');
        const rect = canvasContainer.getBoundingClientRect();

        const clientX = e.clientX || e.pageX;
        const clientY = e.clientY || e.pageY;

        this.dragOffset.x = clientX - rect.left - this.stickers[index].x;
        this.dragOffset.y = clientY - rect.top - this.stickers[index].y;
    }

    handleDragMove(e) {
        if (this.draggingSticker === null) return;

        const canvasContainer = document.getElementById('canvas-container');
        const rect = canvasContainer.getBoundingClientRect();

        const clientX = e.clientX || e.pageX;
        const clientY = e.clientY || e.pageY;

        this.stickers[this.draggingSticker].x = clientX - rect.left - this.dragOffset.x;
        this.stickers[this.draggingSticker].y = clientY - rect.top - this.dragOffset.y;

        this.renderStickers();
    }

    handleDragEnd(e) {
        if (this.draggingSticker === null) return;

        this.saveHistory();
        this.draggingSticker = null;
    }

    moveLayer(direction) {
        if (this.selectedStickerIndex === null) return;

        const sticker = this.stickers[this.selectedStickerIndex];
        const currentZ = sticker.zIndex;
        const newZ = currentZ + direction;

        if (newZ < 0 || newZ >= this.stickers.length) return;

        const otherSticker = this.stickers.find(s => s.zIndex === newZ);
        if (otherSticker) {
            otherSticker.zIndex = currentZ;
        }

        sticker.zIndex = newZ;
        this.saveHistory();
        this.renderStickers();
    }

    deleteSticker() {
        if (this.selectedStickerIndex === null) return;

        this.stickers.splice(this.selectedStickerIndex, 1);
        this.stickers.forEach((s, i) => s.zIndex = i);
        this.deselectSticker();
        this.saveHistory();
        this.renderStickers();
        this.showToast('已删除贴纸');
    }

    saveHistory() {
        const state = {
            stickers: JSON.parse(JSON.stringify(this.stickers)),
            selectedPainting: this.selectedPainting,
            selectedBackground: this.selectedBackground
        };

        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }

        this.history.push(state);

        if (this.history.length > this.maxHistorySize) {
            this.history.shift();
        }

        this.historyIndex = this.history.length - 1;
        this.updateControlButtons();
    }

    undo() {
        if (this.historyIndex <= 0) return;

        this.historyIndex--;
        const state = this.history[this.historyIndex];
        this.stickers = JSON.parse(JSON.stringify(state.stickers));
        this.selectedPainting = state.selectedPainting;
        this.selectedBackground = state.selectedBackground;

        this.deselectSticker();
        this.renderCanvas();
        this.renderStickers();
        this.updateControlButtons();
        this.showToast('已撤销');
    }

    redo() {
        if (this.historyIndex >= this.history.length - 1) return;

        this.historyIndex++;
        const state = this.history[this.historyIndex];
        this.stickers = JSON.parse(JSON.stringify(state.stickers));
        this.selectedPainting = state.selectedPainting;
        this.selectedBackground = state.selectedBackground;

        this.deselectSticker();
        this.renderCanvas();
        this.renderStickers();
        this.updateControlButtons();
        this.showToast('已重做');
    }

    clearStickers() {
        if (this.stickers.length === 0) return;

        this.stickers = [];
        this.deselectSticker();
        this.saveHistory();
        this.renderStickers();
        this.showToast('已清空所有贴纸');
    }

    updateControlButtons() {
        const undoBtn = document.getElementById('undo-btn');
        const redoBtn = document.getElementById('redo-btn');

        undoBtn.classList.toggle('disabled', this.historyIndex <= 0);
        redoBtn.classList.toggle('disabled', this.historyIndex >= this.history.length - 1);
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const onIcon = document.getElementById('sound-on-icon');
        const offIcon = document.getElementById('sound-off-icon');
        
        if (this.soundEnabled) {
            onIcon.style.display = 'block';
            offIcon.style.display = 'none';
            this.showToast('音效已开启');
            this.playSound('click');
        } else {
            onIcon.style.display = 'none';
            offIcon.style.display = 'block';
            this.showToast('音效已关闭');
        }
    }

    async saveImage() {
        this.playSound('save');
        const loading = document.getElementById('loading');
        loading.classList.add('show');

        try {
            const resultImage = await this.generateResultImage();
            
            const link = document.createElement('a');
            link.download = `名画改造-${this.paintings[this.selectedPainting].name}-${Date.now()}.png`;
            link.href = resultImage;
            link.click();

            this.showToast('保存成功！');
        } catch (error) {
            this.showToast('保存失败，请重试');
            console.error('Save error:', error);
        }

        loading.classList.remove('show');
    }

    shareImage() {
        this.playSound('click');
        if (navigator.share) {
            this.saveImage().then(() => {
                navigator.share({
                    title: '名画改造计划',
                    text: '我用Canva可画改造了一幅名画！',
                    url: window.location.href
                }).catch(console.error);
            });
        } else {
            this.showToast('请先保存图片，然后手动分享');
            this.saveImage();
        }
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }

    // 完成创作
    async completeCreation() {
        this.playSound('save');
        
        // 确保loading层是隐藏的
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.remove('show');
        }

        try {
            // 生成最终图片
            const resultImage = await this.generateResultImage();
            
            // 生成随机评分
            const score = Math.floor(Math.random() * 20) + 80; // 80-100分
            
            // 随机选择评价和结语
            const randomComment = this.evaluations.comments[Math.floor(Math.random() * this.evaluations.comments.length)];
            const randomConclusion = this.evaluations.conclusions[Math.floor(Math.random() * this.evaluations.conclusions.length)];
            
            // 更新完成页面
            document.getElementById('result-image').src = resultImage;
            document.getElementById('score-value').textContent = score;
            document.getElementById('evaluation-comment').textContent = randomComment;
            document.getElementById('evaluation-conclusion').textContent = randomConclusion;
            
            // 切换到完成页面
            this.showPage('complete');
        } catch (error) {
            this.showToast('生成失败，请重试');
            console.error('Complete error:', error);
        }
    }

    // 生成结果图片
    async generateResultImage() {
        return new Promise(async (resolve) => {
            const finalCanvas = document.createElement('canvas');
            const finalCtx = finalCanvas.getContext('2d');

            finalCanvas.width = this.canvas.width;
            finalCanvas.height = this.canvas.height;

            // 绘制背景和名画
            finalCtx.drawImage(this.canvas, 0, 0);

            // 绘制所有贴纸（按zIndex排序）
            const sortedStickers = [...this.stickers].sort((a, b) => a.zIndex - b.zIndex);
            
            for (const sticker of sortedStickers) {
                const img = new Image();
                img.src = sticker.image;

                await new Promise((resolveSticker) => {
                    img.onload = () => {
                        finalCtx.save();
                        
                        finalCtx.globalAlpha = sticker.opacity || 1;
                        
                        // 计算画布和容器的缩放比例
                        const canvasRect = this.canvas.getBoundingClientRect();
                        const containerRect = document.getElementById('canvas-container').getBoundingClientRect();
                        
                        const scaleCanvasToContainerX = canvasRect.width / this.canvas.width;
                        const scaleCanvasToContainerY = canvasRect.height / this.canvas.height;
                        
                        // 贴纸在容器中的位置 -> 转换为画布上的坐标
                        const stickerCanvasX = (sticker.x - canvasRect.left) / scaleCanvasToContainerX;
                        const stickerCanvasY = (sticker.y - canvasRect.top) / scaleCanvasToContainerY;
                        
                        finalCtx.translate(stickerCanvasX, stickerCanvasY);
                        finalCtx.rotate(sticker.rotation * Math.PI / 180);
                        finalCtx.scale(sticker.scale, sticker.scale);

                        finalCtx.drawImage(img, -sticker.width / 2, -sticker.height / 2, sticker.width, sticker.height);

                        finalCtx.restore();
                        resolveSticker();
                    };
                });
            }

            resolve(finalCanvas.toDataURL('image/png'));
        });
    }

    // 下载结果图片
    downloadResultImage() {
        const resultImage = document.getElementById('result-image');
        if (resultImage.src) {
            const link = document.createElement('a');
            link.download = `名画改造-${this.paintings[this.selectedPainting].name}-${Date.now()}.png`;
            link.href = resultImage.src;
            link.click();
            this.showToast('下载成功！');
        }
    }

    // 重新创作
    recreate() {
        // 清空贴纸
        this.stickers = [];
        this.history = [];
        this.historyIndex = -1;
        this.renderStickers();
        
        // 返回创作页面
        this.showPage('create');
        this.showToast('开始新的创作吧！');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PaintingRemakeApp();
});