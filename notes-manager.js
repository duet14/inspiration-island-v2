// 笔记管理模块
let userNotes = [];
let drafts = [];
let collections = [];

// 初始化笔记管理
function initNotesManager() {
    // 加载用户笔记
    loadUserNotes();

    // 加载草稿
    loadDrafts();

    // 加载收藏夹
    loadCollections();
}

// 加载用户笔记
function loadUserNotes() {
    // 模拟用户笔记数据
    userNotes = [{
            id: 101,
            title: '我的第一个灵感笔记',
            content: '这是一个测试笔记，用于展示笔记功能。',
            tags: ['测试', '灵感'],
            images: [],
            createdAt: new Date('2025-10-15'),
            updatedAt: new Date('2025-10-15'),
            likes: 10,
            comments: 2,
            isPublic: true,
            status: 'published'
        },
        {
            id: 102,
            title: '学习React的笔记',
            content: '记录了学习React框架的过程和心得。',
            tags: ['编程', 'React', '学习'],
            images: [],
            createdAt: new Date('2025-10-20'),
            updatedAt: new Date('2025-10-22'),
            likes: 25,
            comments: 5,
            isPublic: true,
            status: 'published'
        }
    ];
}

// 加载草稿
function loadDrafts() {
    // 模拟草稿数据
    drafts = [{
        id: 201,
        title: '未完成的旅行计划',
        content: '计划去日本旅行，正在做攻略...',
        tags: ['旅行', '日本'],
        images: [],
        createdAt: new Date('2025-11-01'),
        updatedAt: new Date('2025-11-05'),
        status: 'draft'
    }];
}

// 加载收藏夹
function loadCollections() {
    // 模拟收藏夹数据
    collections = [{
            id: 1,
            name: '设计灵感',
            description: '收集优秀的设计案例',
            noteCount: 12,
            isPrivate: false,
            createdAt: new Date('2025-09-10')
        },
        {
            id: 2,
            name: '编程资源',
            description: '有用的编程学习和工具',
            noteCount: 8,
            isPrivate: false,
            createdAt: new Date('2025-09-15')
        },
        {
            id: 3,
            name: '私人收藏',
            description: '个人喜欢的笔记',
            noteCount: 5,
            isPrivate: true,
            createdAt: new Date('2025-10-01')
        }
    ];
}

// 搜索笔记
function searchNotes(keyword, filters = {}) {
    const { tags, dateRange, sortBy } = filters;

    let results = [...userNotes];

    // 关键字搜索
    if (keyword) {
        const lowerKeyword = keyword.toLowerCase();
        results = results.filter(note =>
            note.title.toLowerCase().includes(lowerKeyword) ||
            note.content.toLowerCase().includes(lowerKeyword) ||
            note.tags.some(tag => tag.toLowerCase().includes(lowerKeyword))
        );
    }

    // 标签筛选
    if (tags && tags.length > 0) {
        results = results.filter(note =>
            tags.every(tag => note.tags.includes(tag))
        );
    }

    // 日期范围筛选
    if (dateRange && dateRange.start && dateRange.end) {
        results = results.filter(note => {
            const noteDate = new Date(note.createdAt);
            return noteDate >= dateRange.start && noteDate <= dateRange.end;
        });
    }

    // 排序
    if (sortBy) {
        switch (sortBy) {
            case 'date_desc':
                results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'date_asc':
                results.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case 'likes_desc':
                results.sort((a, b) => b.likes - a.likes);
                break;
            case 'comments_desc':
                results.sort((a, b) => b.comments - a.comments);
                break;
        }
    }

    return results;
}

// 编辑笔记
function editNote(noteId) {
    const note = userNotes.find(n => n.id === noteId) ||
        drafts.find(d => d.id === noteId);

    if (!note) {
        showToast('笔记不存在', 'error');
        return;
    }

    // 填充表单
    document.getElementById('note-title').value = note.title || '';
    document.getElementById('note-content').value = note.content || '';

    // 添加标签
    if (note.tags && note.tags.length > 0) {
        const selectedTags = document.getElementById('selected-tags');
        selectedTags.innerHTML = '';
        note.tags.forEach(tag => {
            addTagToSelected(tag);
        });
    }

    // 打开创建笔记模态框
    openCreateNote();

    // 标记为编辑模式
    const modal = document.getElementById('create-note-modal');
    modal.dataset.editId = noteId;

    // 更新按钮文本
    const publishBtn = modal.querySelector('.modal-footer .btn-primary');
    if (publishBtn) {
        publishBtn.textContent = '更新笔记';
        publishBtn.onclick = updateNote;
    }
}

// 更新笔记
function updateNote() {
    const modal = document.getElementById('create-note-modal');
    const noteId = parseInt(modal.dataset.editId);

    if (!noteId) {
        showToast('编辑ID不存在', 'error');
        return;
    }

    const title = document.getElementById('note-title').value;
    const content = document.getElementById('note-content').value;
    const tags = Array.from(document.querySelectorAll('.selected-tag span'))
        .map(span => span.textContent);

    // 更新笔记
    const noteIndex = userNotes.findIndex(n => n.id === noteId);
    if (noteIndex !== -1) {
        userNotes[noteIndex].title = title;
        userNotes[noteIndex].content = content;
        userNotes[noteIndex].tags = tags;
        userNotes[noteIndex].updatedAt = new Date();

        showToast('笔记更新成功', 'success');
    } else {
        const draftIndex = drafts.findIndex(d => d.id === noteId);
        if (draftIndex !== -1) {
            drafts[draftIndex].title = title;
            drafts[draftIndex].content = content;
            drafts[draftIndex].tags = tags;
            drafts[draftIndex].updatedAt = new Date();

            showToast('草稿更新成功', 'success');
        } else {
            showToast('笔记不存在', 'error');
            return;
        }
    }

    closeCreateNote();

    // 刷新当前页面
    if (currentTab === 'my-notes') {
        loadMyNotesContent();
    } else if (currentTab === 'home') {
        loadHomeContent();
    }
}

// 删除笔记
function deleteNote(noteId, confirm = true) {
    if (confirm && !window.confirm('确定要删除这个笔记吗？此操作不可撤销。')) {
        return;
    }

    // 从用户笔记中删除
    const noteIndex = userNotes.findIndex(n => n.id === noteId);
    if (noteIndex !== -1) {
        userNotes.splice(noteIndex, 1);
        showToast('笔记已删除', 'success');
    } else {
        // 从草稿中删除
        const draftIndex = drafts.findIndex(d => d.id === noteId);
        if (draftIndex !== -1) {
            drafts.splice(draftIndex, 1);
            showToast('草稿已删除', 'success');
        } else {
            showToast('笔记不存在', 'error');
            return;
        }
    }

    // 刷新当前页面
    if (currentTab === 'my-notes') {
        loadMyNotesContent();
    }
}

// 导出笔记
function exportNote(noteId, format = 'markdown') {
    const note = userNotes.find(n => n.id === noteId);
    if (!note) {
        showToast('笔记不存在', 'error');
        return;
    }

    let content = '';

    switch (format) {
        case 'markdown':
            content = `# ${note.title}\n\n${note.content}\n\n`;
            if (note.tags.length > 0) {
                content += `\n标签: ${note.tags.map(t => `#${t}`).join(' ')}\n`;
            }
            content += `\n创建时间: ${note.createdAt.toLocaleDateString()}\n`;
            content += `更新时间: ${note.updatedAt.toLocaleDateString()}\n`;
            break;
            
        case 'html':
            content = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <title>${note.title}</title>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; }
                        h1 { color: #333; border-bottom: 2px solid #0fa3b1; padding-bottom: 10px; }
                        .tags { margin: 20px 0; }
                        .tag { display: inline-block; background: #f0f0f0; padding: 5px 10px; margin-right: 5px; border-radius: 3px; }
                        .meta { color: #666; font-size: 0.9em; margin-top: 20px; border-top: 1px solid #eee; padding-top: 10px; }
                    </style>
                </head>
                <body>
                    <h1>${note.title}</h1>
                    <div>${note.content.replace(/\n/g, '<br>')}</div>
                    <div class="tags">
                        ${note.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
                    </div>
                    <div class="meta">
                        创建时间: ${note.createdAt.toLocaleDateString()}<br>
                        更新时间: ${note.updatedAt.toLocaleDateString()}
                    </div>
                </body>
                </html>
            `;
            break;
            
        case 'text':
            content = `${note.title}\n\n${note.content}\n\n`;
            if (note.tags.length > 0) {
                content += `标签: ${note.tags.join(', ')}\n`;
            }
            content += `\n创建时间: ${note.createdAt.toLocaleDateString()}\n`;
            content += `更新时间: ${note.updatedAt.toLocaleDateString()}\n`;
            break;
    }
    
    // 创建下载链接
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title.replace(/\s+/g, '_')}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast(`笔记已导出为${format.toUpperCase()}格式`, 'success');
}

// 导入笔记
function importNote(file, callback) {
    if (!file) {
        showToast('请选择文件', 'error');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const content = e.target.result;
            
            // 简单的解析逻辑
            const lines = content.split('\n');
            const title = lines[0].replace(/^#\s*/, '');
            const noteContent = lines.slice(1).join('\n');
            
            // 创建新笔记
            const newNote = {
                id: Date.now(),
                title: title,
                content: noteContent,
                tags: [],
                images: [],
                createdAt: new Date(),
                updatedAt: new Date(),
                likes: 0,
                comments: 0,
                isPublic: false,
                status: 'draft'
            };
            
            drafts.push(newNote);
            
            if (callback) {
                callback(newNote);
            }
            
            showToast('笔记导入成功，已保存为草稿', 'success');
        } catch (error) {
            showToast('文件解析失败', 'error');
            console.error('导入错误:', error);
        }
    };
    
    reader.readAsText(file);
}

// 复制笔记链接
function copyNoteLink(noteId) {
    const note = userNotes.find(n => n.id === noteId);
    if (!note) {
        showToast('笔记不存在', 'error');
        return;
    }
    
    // 模拟笔记链接
    const link = `${window.location.origin}/note/${noteId}`;
    
    navigator.clipboard.writeText(link)
        .then(() => {
            showToast('链接已复制到剪贴板', 'success');
        })
        .catch(err => {
            console.error('复制失败:', err);
            showToast('复制失败，请手动复制', 'error');
        });
}

// 获取笔记统计
function getNoteStats() {
    const totalNotes = userNotes.length;
    const totalDrafts = drafts.length;
    const totalLikes = userNotes.reduce((sum, note) => sum + note.likes, 0);
    const totalComments = userNotes.reduce((sum, note) => sum + note.comments, 0);
    
    // 标签统计
    const tagStats = {};
    userNotes.forEach(note => {
        note.tags.forEach(tag => {
            tagStats[tag] = (tagStats[tag] || 0) + 1;
        });
    });
    
    // 热门标签
    const popularTags = Object.entries(tagStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([tag, count]) => ({ tag, count }));
    
    return {
        totalNotes,
        totalDrafts,
        totalLikes,
        totalComments,
        popularTags
    };
}

// 笔记分类
function categorizeNotes() {
    const categories = {
        design: [],
        programming: [],
        travel: [],
        food: [],
        fitness: [],
        reading: [],
        other: []
    };
    
    userNotes.forEach(note => {
        const tags = note.tags.map(t => t.toLowerCase());
        
        if (tags.some(t => t.includes('设计') || t.includes('ui') || t.includes('ux'))) {
            categories.design.push(note);
        } else if (tags.some(t => t.includes('编程') || t.includes('代码') || t.includes('开发'))) {
            categories.programming.push(note);
        } else if (tags.some(t => t.includes('旅行') || t.includes('旅游'))) {
            categories.travel.push(note);
        } else if (tags.some(t => t.includes('美食') || t.includes('烹饪'))) {
            categories.food.push(note);
        } else if (tags.some(t => t.includes('健身') || t.includes('运动'))) {
            categories.fitness.push(note);
        } else if (tags.some(t => t.includes('阅读') || t.includes('读书'))) {
            categories.reading.push(note);
        } else {
            categories.other.push(note);
        }
    });
    
    return categories;
}