const API_BASE = '/api/records';

let records = [];

const studyForm = document.getElementById('studyForm');
const recordsList = document.getElementById('recordsList');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const closeBtn = document.querySelector('.close');
const clearBtn = document.getElementById('clearBtn');
const totalHoursEl = document.getElementById('totalHours');

document.addEventListener('DOMContentLoaded', () => {
    loadRecords();
    setTodayDate();
});

function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').value = today;
}

async function loadRecords() {
    try {
        const response = await fetch(API_BASE);
        records = await response.json();
        renderRecords();
        updateStats();
    } catch (error) {
        console.error('加载记录失败:', error);
    }
}

function updateStats() {
    const total = records.reduce((sum, r) => sum + parseFloat(r.study_time || 0), 0);
    totalHoursEl.textContent = total.toFixed(1) + ' 小时';
}

function renderRecords() {
    if (records.length === 0) {
        recordsList.innerHTML = `
            <div class="empty-state">
                <div class="icon">📝</div>
                <p>还没有记录，开始写下你的第一笔吧</p>
            </div>
        `;
        return;
    }

    recordsList.innerHTML = records.map(record => `
        <div class="record-card" data-id="${record.id}">
            <div class="record-header">
                <span class="record-date">${formatDate(record.date)}</span>
                <span class="record-time">${record.study_time} 小时</span>
            </div>
            <div class="record-content">
                <strong>所学</strong>
                ${escapeHtml(record.content)}
            </div>
            ${record.self_criticism ? `
                <div class="record-content">
                    <strong>不足</strong>
                    ${escapeHtml(record.self_criticism)}
                </div>
            ` : ''}
            ${record.personal_progress ? `
                <div class="record-content">
                    <strong>收获</strong>
                    ${escapeHtml(record.personal_progress)}
                </div>
            ` : ''}
            <div class="record-actions">
                <button class="btn-edit" onclick="openEditModal(${record.id})">编辑</button>
                <button class="btn-delete" onclick="deleteRecord(${record.id})">删除</button>
            </div>
        </div>
    `).join('');
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('zh-CN', options);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

studyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const data = {
        date: document.getElementById('date').value,
        study_time: parseFloat(document.getElementById('studyTime').value),
        content: document.getElementById('content').value,
        self_criticism: document.getElementById('selfCriticism').value || null,
        personal_progress: document.getElementById('personalProgress').value || null
    };

    try {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.error || '保存失败');
            return;
        }

        alert('保存成功！');
        studyForm.reset();
        setTodayDate();
        loadRecords();
    } catch (error) {
        console.error('保存失败:', error);
        alert('保存失败，请重试');
    }
});

clearBtn.addEventListener('click', () => {
    studyForm.reset();
    setTodayDate();
});

function openEditModal(id) {
    const record = records.find(r => r.id === id);
    if (!record) return;

    document.getElementById('editId').value = record.id;
    document.getElementById('editDate').value = record.date;
    document.getElementById('editStudyTime').value = record.study_time;
    document.getElementById('editContent').value = record.content;
    document.getElementById('editSelfCriticism').value = record.self_criticism || '';
    document.getElementById('editPersonalProgress').value = record.personal_progress || '';

    editModal.classList.add('show');
}

closeBtn.addEventListener('click', () => {
    editModal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === editModal) {
        editModal.classList.remove('show');
    }
});

editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('editId').value;
    const data = {
        date: document.getElementById('editDate').value,
        study_time: parseFloat(document.getElementById('editStudyTime').value),
        content: document.getElementById('editContent').value,
        self_criticism: document.getElementById('editSelfCriticism').value || null,
        personal_progress: document.getElementById('editPersonalProgress').value || null
    };

    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.error || '更新失败');
            return;
        }

        alert('更新成功！');
        editModal.classList.remove('show');
        loadRecords();
    } catch (error) {
        console.error('更新失败:', error);
        alert('更新失败，请重试');
    }
});

async function deleteRecord(id) {
    if (!confirm('确定要删除这条记录吗？')) return;

    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const error = await response.json();
            alert(error.error || '删除失败');
            return;
        }

        alert('删除成功！');
        loadRecords();
    } catch (error) {
        console.error('删除失败:', error);
        alert('删除失败，请重试');
    }
}
