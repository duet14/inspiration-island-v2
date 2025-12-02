// 全局变量
let currentUser = null;
let notes = [];
let users = [];
let currentTab = 'home';
let noteType = 'text';
let uploadedImages = [];

// 页面加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否已登录
    checkLoginStatus();

    // 加载模拟数据
    loadMockData();

    // 初始化事件监听器
    initEventListeners();

    // 加载首页内容
    loadHomeContent();
});

// 检查登录状态
function checkLoginStatus() {
    const loggedIn = localStorage.getItem('loggedIn');
    const username = localStorage.getItem('username');

    if (loggedIn === 'true' && username) {
        currentUser = {
            username: username,
            name: username,
            avatar: 'images/default-avatar.jpg'
        };
        showAppPage();
    } else {
        showLoginPage();
    }
}

// 显示登录页面
function showLoginPage() {
    document.getElementById('login-page').classList.add('active');
    document.getElementById('app-page').classList.remove('active');
}

// 显示应用页面
function showAppPage() {
    document.getElementById('login-page').classList.remove('active');
    document.getElementById('app-page').classList.add('active');

    // 更新用户名显示
    document.getElementById('current-username').textContent = currentUser.name;
    document.getElementById('sidebar-username').textContent = currentUser.name;

    // 切换到首页
    switchTab('home');
}

// 登录功能
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    // 简单的验证
    if (!username || !password) {
        showToast('请输入用户名和密码', 'error');
        return;
    }

    // 模拟登录成功
    currentUser = {
        username: username,
        name: username === 'admin' ? '管理员' : username,
        avatar: 'images/default-avatar.jpg'
    };

    // 保存登录状态
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('username', username);
    if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
    }

    showToast('登录成功！', 'success');
    showAppPage();
}

// 注册功能
function showSignup() {
    document.getElementById('signup-modal').classList.add('active');
}

function closeSignup() {
    document.getElementById('signup-modal').classList.remove('active');
}

function signup() {
    const username = document.getElementById('signup-username').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    // 简单的验证
    if (!username || !email || !password || !confirmPassword) {
        showToast('请填写所有字段', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showToast('两次输入的密码不一致', 'error');
        return;
    }

    // 模拟注册成功
    showToast('注册成功！请登录', 'success');
    closeSignup();

    // 自动填充登录表单
    document.getElementById('username').value = username;
    document.getElementById('password').value = password;
}

// 退出登录
function logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    showLoginPage();
    showToast('已退出登录', 'success');
}

// 切换密码显示
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const icon = document.querySelector('.toggle-password');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// 切换标签页
function switchTab(tabName) {
    // 更新导航按钮状态
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    if (tabName !== 'create') {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if (btn.textContent.includes(tabName.charAt(0).toUpperCase() + tabName.slice(1)) ||
                (tabName === 'home' && btn.querySelector('.fa-home'))) {
                btn.classList.add('active');
            }
        });
    }

    // 隐藏所有内容标签页
    document.querySelectorAll('.content-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // 显示选中的标签页
    const tabElement = document.getElementById(`${tabName}-tab`);
    if (tabElement) {
        tabElement.classList.add('active');
        currentTab = tabName;

        // 加载对应标签页的内容
        loadTabContent(tabName);
    }
}

// 加载标签页内容
function loadTabContent(tabName) {
    switch (tabName) {
        case 'home':
            loadHomeContent();
            break;
        case 'explore':
            loadExploreContent();
            break;
        case 'ai-assistant':
            loadAIAssistantContent();
            break;
        case 'notifications':
            loadNotificationsContent();
            break;
        case 'profile':
            loadProfileContent();
            break;
        case 'my-notes':
            loadMyNotesContent();
            break;
        case 'saved':
            loadSavedContent();
            break;
        case 'settings':
            loadSettingsContent();
            break;
    }
}

// 加载首页内容
function loadHomeContent() {
    const tabContent = document.getElementById('home-tab');

    // 创建动态内容
    tabContent.innerHTML = `
        <div class="feed-header">
            <h2>最新灵感</h2>
            <div class="feed-filter">
                <button class="filter-btn active">推荐</button>
                <button class="filter-btn">关注</button>
                <button class="filter-btn">热门</button>
            </div>
        </div>
        <div class="notes-feed" id="notes-feed">
            <!-- 笔记会通过JavaScript动态加载 -->
        </div>
    `;

    // 加载笔记
    loadNotes();
}

// 加载笔记
function loadNotes() {
    const notesFeed = document.getElementById('notes-feed');

    if (!notesFeed) return;

    // 清空现有内容
    notesFeed.innerHTML = '';

    // 模拟笔记数据
    const mockNotes = [{
            id: 1,
            author: {
                name: '张设计师',
                username: 'designer_zhang',
                avatar: 'https://randomuser.me/api/portraits/women/32.jpg'
            },
            time: '2小时前',
            title: '如何设计一个令人愉悦的用户界面',
            content: '在设计用户界面时，我们不仅要考虑美观，更要考虑用户体验。一个优秀的UI设计应该...',
            images: ['https://picsum.photos/600/400?random=1'],
            tags: ['设计灵感', 'UI设计', '用户体验'],
            likes: 128,
            comments: 24,
            shares: 8,
            isLiked: false,
            isSaved: false
        },
        {
            id: 2,
            author: {
                name: '李程序员',
                username: 'coder_li',
                avatar: 'https://randomuser.me/api/portraits/men/54.jpg'
            },
            time: '5小时前',
            title: '学习JavaScript的10个最佳实践',
            content: 'JavaScript是一门强大的语言，但也有一些需要注意的地方。这里分享一些我在工作中总结的最佳实践...',
            images: [],
            tags: ['编程学习', 'JavaScript', '最佳实践'],
            likes: 89,
            comments: 15,
            shares: 3,
            isLiked: true,
            isSaved: true
        },
        {
            id: 3,
            author: {
                name: '王旅行家',
                username: 'travel_wang',
                avatar: 'https://randomuser.me/api/portraits/women/65.jpg'
            },
            time: '1天前',
            title: '巴厘岛7天自由行攻略',
            content: '刚刚从巴厘岛回来，整理了一份详细的攻略，包括住宿、美食、景点推荐...',
            images: [
                'https://picsum.photos/400/300?random=2',
                'https://picsum.photos/400/300?random=3',
                'https://picsum.photos/400/300?random=4'
            ],
            tags: ['旅行计划', '巴厘岛', '自由行'],
            likes: 256,
            comments: 42,
            shares: 18,
            isLiked: false,
            isSaved: false
        }
    ];

    // 添加笔记到页面
    mockNotes.forEach(note => {
        const noteElement = createNoteElement(note);
        notesFeed.appendChild(noteElement);
    });
}

// 创建笔记元素
function createNoteElement(note) {
    const noteElement = document.createElement('div');
    noteElement.className = 'note-card';
    noteElement.dataset.id = note.id;

    // 构建图片HTML
    let imagesHTML = '';
    if (note.images && note.images.length > 0) {
        if (note.images.length === 1) {
            imagesHTML = `
                <div class="note-images">
                    <img src="${note.images[0]}" alt="笔记图片" class="note-image">
                </div>
            `;
        } else {
            imagesHTML = `
                <div class="note-images">
                    ${note.images.slice(0, 3).map(img => 
                        `<img src="${img}" alt="笔记图片" class="note-image">`
                    ).join('')}
                </div>
            `;
        }
    }
    
    // 构建标签HTML
    let tagsHTML = '';
    if (note.tags && note.tags.length > 0) {
        tagsHTML = `
            <div class="note-tags">
                ${note.tags.map(tag => 
                    `<span class="tag" onclick="searchByTag('${tag}')">#${tag}</span>`
                ).join('')}
            </div>
        `;
    }
    
    noteElement.innerHTML = `
        <div class="note-header">
            <img src="${note.author.avatar}" alt="${note.author.name}" class="note-avatar">
            <div class="note-author">
                <h4>${note.author.name}</h4>
                <span>@${note.author.username}</span>
            </div>
            <span class="note-time">${note.time}</span>
            <div class="note-options">
                <button class="note-menu-btn" onclick="toggleNoteMenu(this)">
                    <i class="fas fa-ellipsis-h"></i>
                </button>
                <div class="note-menu">
                    <a href="#" onclick="saveNote(${note.id})">
                        <i class="fas fa-bookmark"></i> ${note.isSaved ? '取消收藏' : '收藏'}
                    </a>
                    <a href="#" onclick="shareNote(${note.id})">
                        <i class="fas fa-share"></i> 分享
                    </a>
                    <a href="#" onclick="reportNote(${note.id})">
                        <i class="fas fa-flag"></i> 举报
                    </a>
                </div>
            </div>
        </div>
        <div class="note-content">
            ${note.title ? `<h3 class="note-title">${note.title}</h3>` : ''}
            <p class="note-text">${note.content}</p>
            ${imagesHTML}
            ${tagsHTML}
        </div>
        <div class="note-footer">
            <div class="note-stats">
                <div class="note-stat ${note.isLiked ? 'liked' : ''}" onclick="toggleLike(${note.id})">
                    <i class="fas fa-heart"></i>
                    <span>${note.likes}</span>
                </div>
                <div class="note-stat" onclick="focusComment(${note.id})">
                    <i class="fas fa-comment"></i>
                    <span>${note.comments}</span>
                </div>
                <div class="note-stat">
                    <i class="fas fa-share"></i>
                    <span>${note.shares}</span>
                </div>
            </div>
            <div class="note-actions">
                <button class="action-btn ${note.isLiked ? 'liked' : ''}" onclick="toggleLike(${note.id})">
                    <i class="fas fa-heart"></i>
                    <span>${note.isLiked ? '已点赞' : '点赞'}</span>
                </button>
                <button class="action-btn" onclick="focusComment(${note.id})">
                    <i class="fas fa-comment"></i>
                    <span>评论</span>
                </button>
                <button class="action-btn" onclick="shareNote(${note.id})">
                    <i class="fas fa-share"></i>
                    <span>分享</span>
                </button>
            </div>
        </div>
    `;
    
    return noteElement;
}

// 点赞功能
function toggleLike(noteId) {
    const noteElement = document.querySelector(`.note-card[data-id="${noteId}"]`);
    if (!noteElement) return;
    
    const likeBtn = noteElement.querySelector('.action-btn:first-child');
    const likeStat = noteElement.querySelector('.note-stat:first-child');
    const likeCount = likeStat.querySelector('span');
    
    const isLiked = likeBtn.classList.contains('liked');
    
    if (isLiked) {
        // 取消点赞
        likeBtn.classList.remove('liked');
        likeStat.classList.remove('liked');
        likeBtn.innerHTML = '<i class="fas fa-heart"></i><span>点赞</span>';
        likeCount.textContent = parseInt(likeCount.textContent) - 1;
        showToast('已取消点赞', 'success');
    } else {
        // 点赞
        likeBtn.classList.add('liked');
        likeStat.classList.add('liked');
        likeBtn.innerHTML = '<i class="fas fa-heart"></i><span>已点赞</span>';
        likeCount.textContent = parseInt(likeCount.textContent) + 1;
        showToast('点赞成功！', 'success');
    }
}

// 关注功能
function toggleFollow(button) {
    const isFollowing = button.textContent === '已关注';
    
    if (isFollowing) {
        button.textContent = '关注';
        button.classList.remove('following');
        showToast('已取消关注', 'success');
    } else {
        button.textContent = '已关注';
        button.classList.add('following');
        showToast('关注成功！', 'success');
    }
}

// 切换笔记菜单
function toggleNoteMenu(button) {
    const menu = button.nextElementSibling;
    const isActive = menu.classList.contains('active');
    
    // 关闭所有其他菜单
    document.querySelectorAll('.note-menu').forEach(m => {
        m.classList.remove('active');
    });
    
    if (!isActive) {
        menu.classList.add('active');
        
        // 点击其他地方关闭菜单
        setTimeout(() => {
            document.addEventListener('click', closeNoteMenuOnClick);
        }, 0);
    }
}

function closeNoteMenuOnClick(e) {
    if (!e.target.closest('.note-menu') && !e.target.closest('.note-menu-btn')) {
        document.querySelectorAll('.note-menu').forEach(menu => {
            menu.classList.remove('active');
        });
        document.removeEventListener('click', closeNoteMenuOnClick);
    }
}

// 收藏笔记
function saveNote(noteId) {
    const noteElement = document.querySelector(`.note-card[data-id="${noteId}"]`);
    const menuItem = noteElement.querySelector('.note-menu a:first-child');
    
    const isSaved = menuItem.innerHTML.includes('取消收藏');
    
    if (isSaved) {
        menuItem.innerHTML = '<i class="fas fa-bookmark"></i> 收藏';
        showToast('已取消收藏', 'success');
    } else {
        menuItem.innerHTML = '<i class="fas fa-bookmark"></i> 取消收藏';
        showToast('已收藏笔记', 'success');
    }
}

// 分享笔记
function shareNote(noteId) {
    // 模拟分享功能
    if (navigator.share) {
        navigator.share({
            title: '灵感岛 - 灵感笔记',
            text: '看看这篇有趣的灵感笔记！',
            url: window.location.href
        });
    } else {
        showToast('链接已复制到剪贴板', 'success');
        navigator.clipboard.writeText(window.location.href);
    }
}

// 举报笔记
function reportNote(noteId) {
    showToast('感谢您的反馈，我们将尽快处理', 'success');
}

// 评论功能
function focusComment(noteId) {
    const noteElement = document.querySelector(`.note-card[data-id="${noteId}"]`);
    const commentBtn = noteElement.querySelector('.action-btn:nth-child(2)');
    
    // 添加评论输入框
    const noteFooter = noteElement.querySelector('.note-footer');
    const existingCommentInput = noteElement.querySelector('.comment-input');
    
    if (existingCommentInput) {
        existingCommentInput.remove();
        return;
    }
    
    const commentInput = document.createElement('div');
    commentInput.className = 'comment-input';
    commentInput.innerHTML = `
        <div class="input-group" style="margin-top: 1rem;">
            <input type="text" placeholder="写下你的评论..." id="comment-${noteId}">
            <button onclick="postComment(${noteId})" style="margin-left: 0.5rem; padding: 0.5rem 1rem;">
                <i class="fas fa-paper-plane"></i>
            </button>
        </div>
    `;
    
    noteFooter.appendChild(commentInput);
    document.getElementById(`comment-${noteId}`).focus();
}

function postComment(noteId) {
    const commentInput = document.getElementById(`comment-${noteId}`);
    const comment = commentInput.value.trim();
    
    if (!comment) {
        showToast('请输入评论内容', 'error');
        return;
    }
    
    // 更新评论数
    const noteElement = document.querySelector(`.note-card[data-id="${noteId}"]`);
    const commentStat = noteElement.querySelector('.note-stat:nth-child(2) span');
    commentStat.textContent = parseInt(commentStat.textContent) + 1;
    
    // 清空输入框
    commentInput.value = '';
    
    showToast('评论发布成功！', 'success');
}

// 搜索标签
function searchByTag(tag) {
    showToast(`搜索标签: #${tag}`, 'success');
    // 这里可以跳转到搜索页面或过滤笔记
}

// 打开创建笔记模态框
function openCreateNote(type) {
    if (type) {
        selectNoteType(type);
    }
    
    document.getElementById('create-note-modal').classList.add('active');
}

// 关闭创建笔记模态框
function closeCreateNote() {
    document.getElementById('create-note-modal').classList.remove('active');
    resetNoteForm();
}

// 选择笔记类型
function selectNoteType(type) {
    noteType = type;
    
    // 更新按钮状态
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.type === type) {
            btn.classList.add('active');
        }
    });
    
    // 显示对应的编辑器
    document.querySelectorAll('.editor').forEach(editor => {
        editor.classList.remove('active');
    });
    
    document.getElementById(`${type}-editor`).classList.add('active');
}

// 重置笔记表单
function resetNoteForm() {
    document.getElementById('note-title').value = '';
    document.getElementById('note-content').value = '';
    document.getElementById('image-caption').value = '';
    document.getElementById('selected-tags').innerHTML = '';
    document.getElementById('uploaded-images').innerHTML = '';
    document.getElementById('time-estimate').value = '';
    document.getElementById('budget-estimate').value = '';
    document.getElementById('difficulty-level').value = '';
    document.querySelector('input[name="privacy"][value="public"]').checked = true;
    document.getElementById('ai-suggestion').classList.remove('active');
    uploadedImages = [];
    
    selectNoteType('text');
}

// 格式化文本
function formatText(type) {
    const textarea = document.getElementById('note-content');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    
    let formattedText = '';
    
    switch(type) {
        case 'bold':
            formattedText = `**${selectedText}**`;
            break;
        case 'italic':
            formattedText = `*${selectedText}*`;
            break;
        case 'underline':
            formattedText = `<u>${selectedText}</u>`;
            break;
    }
    
    textarea.value = textarea.value.substring(0, start) + 
                     formattedText + 
                     textarea.value.substring(end);
    
    // 恢复光标位置
    textarea.focus();
    textarea.setSelectionRange(start + formattedText.length, start + formattedText.length);
}

// 插入表情
function insertEmoji() {
    const textarea = document.getElementById('note-content');
    const emoji = '😊';
    
    const start = textarea.selectionStart;
    textarea.value = textarea.value.substring(0, start) + 
                     emoji + 
                     textarea.value.substring(textarea.selectionEnd);
    
    textarea.focus();
    textarea.setSelectionRange(start + emoji.length, start + emoji.length);
}

// 添加标签
function addTag() {
    const tagInput = document.getElementById('tag-input');
    const tag = tagInput.value.trim();
    
    if (tag) {
        addTagToSelected(tag);
        tagInput.value = '';
    }
}

// 按回车添加标签
function addTagOnEnter(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        addTag();
    }
}

// 添加标签到已选列表
function addTagToSelected(tag) {
    const selectedTags = document.getElementById('selected-tags');
    
    // 检查是否已存在
    const existingTags = Array.from(selectedTags.querySelectorAll('.selected-tag span'))
        .map(span => span.textContent);
    
    if (existingTags.includes(tag)) {
        showToast('标签已存在', 'warning');
        return;
    }
    
    const tagElement = document.createElement('div');
    tagElement.className = 'selected-tag';
    tagElement.innerHTML = `
        <span>${tag}</span>
        <button class="remove-tag" onclick="removeTag(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    selectedTags.appendChild(tagElement);
}

// 添加推荐标签
function addSuggestedTag(tag) {
    addTagToSelected(tag);
}

// 移除标签
function removeTag(button) {
    button.parentElement.remove();
}

// 处理图片上传
function handleImageUpload(event) {
    const files = event.target.files;
    
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // 检查文件类型
        if (!file.type.match('image.*')) {
            showToast('请上传图片文件', 'error');
            continue;
        }
        
        // 检查文件大小 (最大50MB)
        if (file.size > 50 * 1024 * 1024) {
            showToast('图片大小不能超过50MB', 'error');
            continue;
        }
        
        // 创建预览
        const reader = new FileReader();
        reader.onload = function(e) {
            const imageUrl = e.target.result;
            uploadedImages.push({
                url: imageUrl,
                file: file
            });
            
            updateImagePreview();
        };
        reader.readAsDataURL(file);
    }
    
    // 清空文件输入，以便可以再次选择相同文件
    event.target.value = '';
}

// 更新图片预览
function updateImagePreview() {
    const uploadedImagesContainer = document.getElementById('uploaded-images');
    uploadedImagesContainer.innerHTML = '';
    
    uploadedImages.forEach((image, index) => {
        const imageElement = document.createElement('div');
        imageElement.className = 'uploaded-image';
        imageElement.innerHTML = `
            <img src="${image.url}" alt="上传的图片">
            <button class="remove-image" onclick="removeImage(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        uploadedImagesContainer.appendChild(imageElement);
    });
}

// 移除图片
function removeImage(index) {
    uploadedImages.splice(index, 1);
    updateImagePreview();
}

// 请求AI帮助
function requestAIHelp() {
    const title = document.getElementById('note-title').value;
    const content = document.getElementById('note-content').value;
    const tags = Array.from(document.querySelectorAll('.selected-tag span'))
        .map(span => span.textContent);
    
    if (!content && !title) {
        showToast('请先输入一些内容', 'warning');
        return;
    }
    
    const aiSuggestion = document.getElementById('ai-suggestion');
    aiSuggestion.classList.add('active');
    
    // 模拟AI思考
    aiSuggestion.innerHTML = `
        <div class="thinking">
            <i class="fas fa-spinner fa-spin"></i>
            <span>AI助手正在思考...</span>
        </div>
    `;
    
    // 模拟AI响应
    setTimeout(() => {
        const suggestions = [
            '建议添加更详细的实施步骤',
            '这个主题可以添加一些相关标签：创意、实践',
            '考虑添加预计时间和难度等级',
            '可以加入一些图片让内容更生动',
            '建议将内容分段，提高可读性'
        ];
        
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
        
        aiSuggestion.innerHTML = `
            <div class="suggestion-content">
                <strong><i class="fas fa-robot"></i> AI优化建议</strong>
                <p>${randomSuggestion}</p>
                <button class="apply-suggestion" onclick="applyAISuggestion()">应用建议</button>
            </div>
        `;
    }, 1500);
}

// 应用AI建议
function applyAISuggestion() {
    showToast('已应用AI建议', 'success');
}

// 保存为草稿
function saveAsDraft() {
    showToast('已保存到草稿箱', 'success');
    closeCreateNote();
}

// 发布笔记
function publishNote() {
    const title = document.getElementById('note-title').value;
    const content = document.getElementById('note-content').value;
    const tags = Array.from(document.querySelectorAll('.selected-tag span'))
        .map(span => span.textContent);
    
    if (!content && uploadedImages.length === 0) {
        showToast('请添加内容或图片', 'error');
        return;
    }
    
    // 创建新笔记对象
    const newNote = {
        id: Date.now(),
        author: {
            name: currentUser.name,
            username: currentUser.username,
            avatar: currentUser.avatar
        },
        time: '刚刚',
        title: title,
        content: content,
        images: uploadedImages.map(img => img.url),
        tags: tags,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        isSaved: false
    };
    
    // 添加到笔记列表
    notes.unshift(newNote);
    
    showToast('笔记发布成功！', 'success');
    closeCreateNote();
    
    // 刷新首页内容
    if (currentTab === 'home') {
        loadHomeContent();
    }
}

// 加载探索页面内容
function loadExploreContent() {
    const tabContent = document.getElementById('explore-tab');
    
    tabContent.innerHTML = `
        <div class="explore-header">
            <h2>发现灵感</h2>
            <div class="explore-categories">
                <button class="category-btn active">全部</button>
                <button class="category-btn">设计</button>
                <button class="category-btn">编程</button>
                <button class="category-btn">旅行</button>
                <button class="category-btn">美食</button>
                <button class="category-btn">健身</button>
                <button class="category-btn">阅读</button>
            </div>
        </div>
        <div class="explore-grid" id="explore-grid">
            <!-- 探索内容会动态加载 -->
        </div>
    `;
}

// 加载AI助手页面内容
function loadAIAssistantContent() {
    const tabContent = document.getElementById('ai-assistant-tab');
    
    tabContent.innerHTML = `
        <div class="ai-assistant-container">
            <div class="ai-chat-container">
                <div class="ai-chat-header">
                    <h3><i class="fas fa-robot"></i> AI灵感助手</h3>
                    <p>我可以帮你生成创意、优化内容、解答问题</p>
                </div>
                <div class="ai-chat-messages" id="ai-chat-messages">
                    <div class="message assistant">
                        <div class="message-avatar">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div class="message-content">
                            <div class="message-text">
                                你好！我是灵感岛的AI助手。我可以帮助你：
                                <ul style="margin-top: 0.5rem; padding-left: 1.5rem;">
                                    <li>生成创意灵感</li>
                                    <li>优化你的笔记内容</li>
                                    <li>回答关于灵感实现的问题</li>
                                    <li>提供学习建议</li>
                                </ul>
                                请问有什么可以帮你的吗？
                            </div>
                            <div class="message-time">刚刚</div>
                        </div>
                    </div>
                </div>
                <div class="ai-chat-input">
                    <input type="text" id="ai-message-input" placeholder="输入你的问题或需求..." onkeydown="sendAIOnEnter(event)">
                    <button id="send-ai-message" onclick="sendAIMessage()">
                        <i class="fas fa-paper-plane"></i> 发送
                    </button>
                </div>
            </div>
            
            <div class="ai-quick-actions">
                <div class="ai-quick-action" onclick="quickAIAction('generate')">
                    <i class="fas fa-lightbulb"></i>
                    <h4>生成创意</h4>
                    <p>为你生成新的灵感想法</p>
                </div>
                <div class="ai-quick-action" onclick="quickAIAction('optimize')">
                    <i class="fas fa-magic"></i>
                    <h4>优化内容</h4>
                    <p>优化你的笔记内容和结构</p>
                </div>
                <div class="ai-quick-action" onclick="quickAIAction('question')">
                    <i class="fas fa-question-circle"></i>
                    <h4>回答问题</h4>
                    <p>解答关于灵感实现的疑问</p>
                </div>
                <div class="ai-quick-action" onclick="quickAIAction('plan')">
                    <i class="fas fa-tasks"></i>
                    <h4>制定计划</h4>
                    <p>为你的灵感制定实现计划</p>
                </div>
            </div>
        </div>
    `;
    
    // 初始化AI聊天
    initAIChat();
}

// 加载通知页面内容
function loadNotificationsContent() {
    const tabContent = document.getElementById('notifications-tab');
    
    tabContent.innerHTML = `
        <div class="notifications-header">
            <h2>通知</h2>
            <div class="notification-filters">
                <button class="filter-btn active">全部</button>
                <button class="filter-btn">未读</button>
                <button class="filter-btn">点赞</button>
                <button class="filter-btn">评论</button>
                <button class="filter-btn">关注</button>
            </div>
        </div>
        <div class="notifications-list" id="notifications-list">
            <!-- 通知会动态加载 -->
        </div>
    `;
    
    loadNotifications();
}

// 加载通知
function loadNotifications() {
    const notificationsList = document.getElementById('notifications-list');
    
    if (!notificationsList) return;
    
    const mockNotifications = [
        {
            id: 1,
            type: 'like',
            user: {
                name: '张设计师',
                avatar: 'https://randomuser.me/api/portraits/women/32.jpg'
            },
            content: '喜欢了你的笔记"如何设计一个令人愉悦的用户界面"',
            time: '2小时前',
            read: false
        },
        {
            id: 2,
            type: 'comment',
            user: {
                name: '李程序员',
                avatar: 'https://randomuser.me/api/portraits/men/54.jpg'
            },
            content: '评论了你的笔记"学习JavaScript的10个最佳实践"：很有用的分享！',
            time: '5小时前',
            read: true
        },
        {
            id: 3,
            type: 'follow',
            user: {
                name: '新用户',
                avatar: 'https://randomuser.me/api/portraits/men/22.jpg'
            },
            content: '开始关注你',
            time: '1天前',
            read: false
        },
        {
            id: 4,
            type: 'system',
            user: null,
            content: '你的笔记"巴厘岛旅行攻略"被选为精选内容',
            time: '2天前',
            read: true
        }
    ];
    
    notificationsList.innerHTML = '';
    
    mockNotifications.forEach(notification => {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification-item ${notification.read ? '' : 'unread'}`;
        
        let iconClass = '';
        let icon = '';
        
        switch(notification.type) {
            case 'like':
                iconClass = 'like';
                icon = '<i class="fas fa-heart"></i>';
                break;
            case 'comment':
                iconClass = 'comment';
                icon = '<i class="fas fa-comment"></i>';
                break;
            case 'follow':
                iconClass = 'follow';
                icon = '<i class="fas fa-user-plus"></i>';
                break;
            case 'system':
                iconClass = 'system';
                icon = '<i class="fas fa-bell"></i>';
                break;
        }
        
        notificationElement.innerHTML = `
            <div class="notification-icon ${iconClass}">
                ${icon}
            </div>
            <div class="notification-content">
                <p>
                    ${notification.user ? 
                        `<img src="${notification.user.avatar}" alt="${notification.user.name}" style="width: 20px; height: 20px; border-radius: 50%; vertical-align: middle; margin-right: 0.5rem;">` : 
                        ''
                    }
                    ${notification.user ? `<strong>${notification.user.name}</strong>` : '系统通知'}
                    ${notification.content}
                </p>
                <div class="notification-time">${notification.time}</div>
            </div>
            <div class="notification-actions">
                ${!notification.read ? 
                    `<button class="mark-read-btn" onclick="markNotificationAsRead(${notification.id})">标记已读</button>` : 
                    ''
                }
            </div>
        `;
        
        notificationsList.appendChild(notificationElement);
    });
}

// 标记通知为已读
function markNotificationAsRead(notificationId) {
    const notificationElement = document.querySelector(`.notification-item[data-id="${notificationId}"]`);
    if (notificationElement) {
        notificationElement.classList.remove('unread');
        notificationElement.querySelector('.mark-read-btn').remove();
        
        // 更新未读计数
        const badge = document.querySelector('.nav-btn .badge');
        if (badge) {
            const currentCount = parseInt(badge.textContent);
            if (currentCount > 0) {
                badge.textContent = currentCount - 1;
                if (currentCount - 1 === 0) {
                    badge.style.display = 'none';
                }
            }
        }
        
        showToast('通知已标记为已读', 'success');
    }
}

// 加载个人资料页面内容
function loadProfileContent() {
    const tabContent = document.getElementById('profile-tab');
    
    tabContent.innerHTML = `
        <div class="profile-header">
            <div class="profile-cover">
                <img src="${currentUser.avatar}" alt="${currentUser.name}" class="profile-cover-avatar">
                <div class="profile-cover-info">
                    <h1>${currentUser.name}</h1>
                    <p>@${currentUser.username} · 加入于2023年10月</p>
                    <div class="profile-cover-stats">
                        <div class="profile-cover-stat">
                            <strong>128</strong>
                            <span>笔记</span>
                        </div>
                        <div class="profile-cover-stat">
                            <strong>456</strong>
                            <span>关注</span>
                        </div>
                        <div class="profile-cover-stat">
                            <strong>2.3k</strong>
                            <span>粉丝</span>
                        </div>
                    </div>
                </div>
                <div class="profile-cover-actions">
                    <button class="btn-primary">
                        <i class="fas fa-edit"></i> 编辑资料
                    </button>
                    <button class="btn-secondary">
                        <i class="fas fa-share"></i> 分享
                    </button>
                </div>
            </div>
        </div>
        
        <div class="profile-tabs">
            <button class="profile-tab active" onclick="switchProfileTab('notes')">笔记</button>
            <button class="profile-tab" onclick="switchProfileTab('collections')">收藏</button>
            <button class="profile-tab" onclick="switchProfileTab('likes')">点赞</button>
            <button class="profile-tab" onclick="switchProfileTab('about')">关于</button>
        </div>
        
        <div class="profile-content">
            <div id="profile-notes" class="profile-tab-content active">
                <!-- 用户的笔记会在这里显示 -->
            </div>
            <div id="profile-collections" class="profile-tab-content">
                <!-- 收藏内容 -->
            </div>
            <div id="profile-likes" class="profile-tab-content">
                <!-- 点赞内容 -->
            </div>
            <div id="profile-about" class="profile-tab-content">
                <!-- 关于用户 -->
            </div>
        </div>
    `;
}

// 切换个人资料标签页
function switchProfileTab(tabName) {
    // 更新标签按钮状态
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    event.target.classList.add('active');
    
    // 隐藏所有内容
    document.querySelectorAll('.profile-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // 显示选中的内容
    document.getElementById(`profile-${tabName}`).classList.add('active');
}

// 加载我的笔记页面内容
function loadMyNotesContent() {
    const tabContent = document.getElementById('my-notes-tab');
    
    tabContent.innerHTML = `
        <div class="my-notes-header">
            <h2>我的笔记</h2>
            <div class="my-notes-actions">
                <button class="btn-primary" onclick="openCreateNote()">
                    <i class="fas fa-plus"></i> 新建笔记
                </button>
                <button class="btn-secondary">
                    <i class="fas fa-filter"></i> 筛选
                </button>
            </div>
        </div>
        <div class="my-notes-list" id="my-notes-list">
            <!-- 用户的笔记会在这里显示 -->
        </div>
    `;
}

// 加载收藏页面内容
function loadSavedContent() {
    const tabContent = document.getElementById('saved-tab');
    
    tabContent.innerHTML = `
        <div class="saved-header">
            <h2>我的收藏</h2>
            <div class="saved-filters">
                <button class="filter-btn active">全部</button>
                <button class="filter-btn">灵感</button>
                <button class="filter-btn">教程</button>
                <button class="filter-btn">资源</button>
            </div>
        </div>
        <div class="saved-grid" id="saved-grid">
            <!-- 收藏内容会在这里显示 -->
        </div>
    `;
}

// 加载设置页面内容
function loadSettingsContent() {
    const tabContent = document.getElementById('settings-tab');
    
    tabContent.innerHTML = `
        <div class="settings-container">
            <h2>设置</h2>
            
            <div class="settings-section">
                <h3><i class="fas fa-user-cog"></i> 账户设置</h3>
                <div class="settings-group">
                    <div class="setting-item">
                        <label>用户名</label>
                        <input type="text" value="${currentUser.username}" readonly>
                    </div>
                    <div class="setting-item">
                        <label>邮箱</label>
                        <input type="email" value="user@example.com">
                    </div>
                    <div class="setting-item">
                        <label>密码</label>
                        <input type="password" value="********">
                    </div>
                </div>
            </div>
            
            <div class="settings-section">
                <h3><i class="fas fa-bell"></i> 通知设置</h3>
                <div class="settings-group">
                    <div class="setting-item toggle">
                        <label>新粉丝通知</label>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="setting-item toggle">
                        <label>点赞通知</label>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="setting-item toggle">
                        <label>评论通知</label>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
            </div>
            
            <div class="settings-section">
                <h3><i class="fas fa-palette"></i> 外观设置</h3>
                <div class="settings-group">
                    <div class="setting-item">
                        <label>主题</label>
                        <select>
                            <option>浅色</option>
                            <option>深色</option>
                            <option>自动</option>
                        </select>
                    </div>
                    <div class="setting-item">
                        <label>语言</label>
                        <select>
                            <option selected>简体中文</option>
                            <option>English</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <div class="settings-actions">
                <button class="btn-primary">保存设置</button>
                <button class="btn-secondary">恢复默认</button>
            </div>
        </div>
    `;
}

// 切换用户菜单
function toggleUserMenu() {
    const dropdown = document.getElementById('user-dropdown');
    dropdown.classList.toggle('active');
    
    // 点击其他地方关闭菜单
    if (dropdown.classList.contains('active')) {
        setTimeout(() => {
            document.addEventListener('click', closeUserMenuOnClick);
        }, 0);
    }
}

function closeUserMenuOnClick(e) {
    const dropdown = document.getElementById('user-dropdown');
    if (!e.target.closest('.user-menu') && !e.target.closest('.user-dropdown')) {
        dropdown.classList.remove('active');
        document.removeEventListener('click', closeUserMenuOnClick);
    }
}

// 跳转到首页
function goToHome() {
    switchTab('home');
}

// 显示消息提示
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '';
    switch(type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        default:
            icon = '<i class="fas fa-info-circle"></i>';
    }
    
    toast.innerHTML = `
        ${icon}
        <div class="toast-content">
            <strong>${type === 'success' ? '成功' : type === 'error' ? '错误' : '提示'}</strong>
            <p>${message}</p>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    // 自动移除
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 初始化事件监听器
function initEventListeners() {
    // 登录表单回车提交
    document.getElementById('password').addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            login();
        }
    });
    
    // 监听模态框外部点击关闭
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// 加载模拟数据
function loadMockData() {
    // 这里可以加载更多的模拟数据
    notes = [];
    users = [];
}

// 页面滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});