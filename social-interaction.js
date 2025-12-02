// 社交互动模块
let followingUsers = new Set(['designer_zhang', 'coder_li', 'travel_wang']);

// 初始化社交功能
function initSocialInteraction() {
    // 加载关注列表
    loadFollowingList();

    // 加载消息通知
    loadMessages();
}

// 切换关注状态
function toggleFollow(button) {
    const userSuggestion = button.closest('.user-suggestion');
    const username = userSuggestion.querySelector('.user-info strong').textContent;

    const isFollowing = button.textContent === '已关注';

    if (isFollowing) {
        // 取消关注
        followingUsers.delete(username);
        button.textContent = '关注';
        button.classList.remove('following');
        showToast(`已取消关注${username}`, 'success');
    } else {
        // 关注
        followingUsers.add(username);
        button.textContent = '已关注';
        button.classList.add('following');
        showToast(`已关注${username}`, 'success');

        // 发送关注通知
        sendFollowNotification(username);
    }

    // 更新关注列表
    updateFollowingCount();
}

// 发送关注通知
function sendFollowNotification(username) {
    // 模拟发送通知
    console.log(`发送关注通知给 ${username}`);

    // 在实际应用中，这里会调用后端API发送通知
}

// 更新关注数
function updateFollowingCount() {
    const followingCount = followingUsers.size;

    // 更新侧边栏统计
    const followingStat = document.querySelector('.user-stats .stat:nth-child(2) strong');
    if (followingStat) {
        followingStat.textContent = followingCount;
    }

    // 更新个人资料页统计
    const profileFollowingStat = document.querySelector('.profile-cover-stat:nth-child(2) strong');
    if (profileFollowingStat) {
        profileFollowingStat.textContent = followingCount;
    }
}

// 加载关注列表
function loadFollowingList() {
    // 在实际应用中，这里会从服务器加载关注列表
    updateFollowingCount();
}

// 加载消息
function loadMessages() {
    // 模拟未读消息数
    const unreadCount = 3;

    // 更新导航栏徽章
    const badge = document.querySelector('.nav-btn .badge');
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = 'inline-block';
    }
}

// 分享到社交媒体
function shareToSocialMedia(platform, noteId) {
    const note = getNoteById(noteId);
    if (!note) return;

    const shareUrl = window.location.href;
    const shareText = `看看这篇灵感笔记：${note.title}`;

    let shareWindowUrl = '';

    switch (platform) {
        case 'wechat':
            showToast('请使用微信扫描分享', 'info');
            // 在实际应用中，这里会生成微信分享二维码
            return;
        case 'weibo':
            shareWindowUrl = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`;
            break;
        case 'qq':
            shareWindowUrl = `https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`;
            break;
        case 'douban':
            shareWindowUrl = `https://www.douban.com/share/service?href=${encodeURIComponent(shareUrl)}&name=${encodeURIComponent(shareText)}`;
            break;
    }

    if (shareWindowUrl) {
        window.open(shareWindowUrl, '_blank', 'width=600,height=400');
    }
}

// 获取笔记
function getNoteById(noteId) {
    // 在实际应用中，这里会从服务器获取笔记
    return null;
}

// 发送私信
function sendPrivateMessage(userId, message) {
    // 模拟发送私信
    console.log(`发送私信给用户 ${userId}: ${message}`);

    showToast('消息发送成功', 'success');
}

// 创建群聊
function createGroupChat(userIds, groupName) {
    // 模拟创建群聊
    console.log(`创建群聊 ${groupName}，成员：${userIds.join(', ')}`);

    showToast('群聊创建成功', 'success');
}

// 邀请好友
function inviteFriend(email, message) {
    // 模拟邀请好友
    console.log(`邀请好友 ${email}: ${message}`);

    showToast('邀请已发送', 'success');
}

// 举报用户
function reportUser(userId, reason) {
    // 模拟举报用户
    console.log(`举报用户 ${userId}，原因：${reason}`);

    showToast('举报已提交，我们将尽快处理', 'success');
}

// 屏蔽用户
function blockUser(userId) {
    // 模拟屏蔽用户
    console.log(`屏蔽用户 ${userId}`);

    showToast('用户已屏蔽', 'success');
}

// 保存到收藏夹
function saveToCollection(noteId, collectionName) {
    // 模拟保存到收藏夹
    console.log(`笔记 ${noteId} 保存到收藏夹 ${collectionName}`);

    showToast('已保存到收藏夹', 'success');
}

// 创建新收藏夹
function createCollection(collectionName, isPrivate) {
    // 模拟创建收藏夹
    console.log(`创建收藏夹 ${collectionName}，私密：${isPrivate}`);

    showToast('收藏夹创建成功', 'success');
}