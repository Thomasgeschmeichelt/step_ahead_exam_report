// 错题原因映射
const reasonMap = {
    'calculation': '计算粗心',
    'reading': '审题不清',
    'understanding': '题目读不懂',
    'knowledge': '知识点遗忘'
};

const gradeMap = {
    'A*': 'A* (90～100)',
    'A': 'A (80～90)',
    'B': 'B (70～80)',
    'C': 'C (60～70)',
    'D': 'D (50～60)',
    'E': 'E (40～50)',
    'U': 'U (0～40)'
};

// 测试模式数据
const testData = {
    studentName: '张三',
    testName: 'CIE P1 模考（9709_s19_11）',
    assignDate: '2025-12-15',
    submitDate: '2025-12-22',
    planTime: '120',
    actualTime: '105',
    totalScore: '75',
    studentScore: '55',
    grade: 'B',
    taTeacher: '郑依林',
    markingTeacher: '王婕利',
    analysis: '一塌糊涂，开卷做成这样真的没问题吗，要好好反思一下了，学校里面到底在干嘛，笔记也没有记，作业有没有好好做。\n\n开卷的情况在，暴露出来三角函数和积分问题，说明这个问题不小，后面需要专题强化一下。\n\n还有，这个书写是真的差，一方面字迹潦草，一方面步骤经常偷懒嫌麻烦。\n\n总体表现不太行，基础知识掌握不够扎实。',
    improvement: {
        q1: '1. 重点复习三角函数和积分的基础概念\n2. 建立完整的知识体系和思维导图\n3. 每天安排30分钟进行基础训练。',
        q2: '1. 课堂认真记笔记\n2. 课后及时整理\n3. 每次作业都要按时认真完成\n4. 建立错题本，定期复习。',
        q3: '1. 练习工整的数学书写\n2. 解题过程要完整，不能偷懒\n3. 模拟考试环境进行限时训练。',
        q4: '1. 本周（12月23-29日）：专题复习三角函数\n2. 下周（12月30-1月5日）：专题复习积分\n3. 之后：进行综合模拟考试。',
        q5: '1. 保持积极心态\n2. 遇到困难及时向老师或同学请教\n3. 定期进行自我评估和调整学习策略。'
    },
    mistakes: [
        { number: '第5题', deduction: 5, reason: 'calculation', knowledge: '二次函数对称轴的求解' },
        { number: '第8题', deduction: 4, reason: 'reading', knowledge: '题目要求条件理解不够完整' },
        { number: '第15题', deduction: 8, reason: 'knowledge', knowledge: '立体几何中截面问题的分析方法' },
        { number: '第18题(2)', deduction: 3, reason: 'calculation', knowledge: '分母有理化步骤计算错误' },    
        { number: '第20题', deduction: 6, reason: 'understanding', knowledge: '导数在切线方程中的应用' },
        { number: '第22题(1)', deduction: 4, reason: 'knowledge', knowledge: '等比数列求和公式记忆模糊' },
        { number: '第23题', deduction: 10, reason: 'reading', knowledge: '忽略了定义域的限制条件' },
        { number: '第25题(3)', deduction: 5, reason: 'calculation', knowledge: '向量数量积运算符号错误' },
        { number: '第1题', deduction: 2, reason: 'calculation', knowledge: '基础代数运算符号错误' },
        { number: '第3题', deduction: 3, reason: 'reading', knowledge: '题目给出的已知量提取错误' },
        { number: '第6题', deduction: 5, reason: 'knowledge', knowledge: '等差数列通项公式应用不熟练' },
        { number: '第9题', deduction: 4, reason: 'understanding', knowledge: '对函数单调性的定义理解有偏差' },
        { number: '第11题', deduction: 6, reason: 'calculation', knowledge: '圆锥曲线方程化简过程出错' },
        { number: '第13题', deduction: 5, reason: 'knowledge', knowledge: '平面向量共线的充要条件记忆模糊' },
        { number: '第17题', deduction: 7, reason: 'reading', knowledge: '忽略了题目中关于正整数的限制' },
        { number: '第24题', deduction: 9, reason: 'understanding', knowledge: '排列组合中重复计数问题' },
    ],
    logoSize: '200'
};

// 全局变量
let uploadedPdfFile = null;
let mistakes = []; // 存储错题信息
let currentMistakeIndex = null; // 当前编辑的错题索引
let logoImageData = null; // 存储logo图片数据

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeUploadArea();
    initializeDialogs();
    initializeLogoUpload();
    loadDefaultLogo();
    initializeGenerateBtn();
    initializeTestMode();
});

// ==================== 测试模式 ====================
function initializeTestMode() {
    const testModeCheckbox = document.getElementById('testModeCheckbox');
    testModeCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            loadTestData();
        } else {
            clearAllData();
        }
    });
}

function loadTestData() {
    // 填充基本信息
    document.getElementById('studentName').value = testData.studentName || '';
    document.getElementById('testName').value = testData.testName || '';
    document.getElementById('assignDate').value = testData.assignDate || '';
    document.getElementById('submitDate').value = testData.submitDate || '';
    document.getElementById('planTime').value = testData.planTime || '';
    document.getElementById('actualTime').value = testData.actualTime || '';
    document.getElementById('totalScore').value = testData.totalScore || '';
    document.getElementById('studentScore').value = testData.studentScore || '';
    document.getElementById('grade').value = testData.grade || '';
    document.getElementById('taTeacher').value = testData.taTeacher || '';
    document.getElementById('markingTeacher').value = testData.markingTeacher || '';
    document.getElementById('analysisEditor').value = testData.analysis || '';
    
    // 填充提升建议（添加安全检查）
    if (testData.improvement) {
        document.getElementById('improvement1').value = testData.improvement.q1 || '';
        document.getElementById('improvement2').value = testData.improvement.q2 || '';
        document.getElementById('improvement3').value = testData.improvement.q3 || '';
        document.getElementById('improvement4').value = testData.improvement.q4 || '';
        document.getElementById('improvement5').value = testData.improvement.q5 || '';
    }
    
    document.getElementById('logoSize').value = testData.logoSize || '200';
    
    // 加载测试错题
    mistakes = JSON.parse(JSON.stringify(testData.mistakes || []));
    updateMistakeList();
    
    console.log('✓ 测试模式已激活，数据已加载');
    console.log('✓ 基本信息:', {
        studentName: testData.studentName,
        testName: testData.testName,
        grade: testData.grade
    });
    console.log('✓ 提升建议:', testData.improvement);
    console.log('✓ 错题数量:', mistakes.length);
}

function clearAllData() {
    // 清空基本信息
    document.getElementById('studentName').value = '';
    document.getElementById('testName').value = '';
    document.getElementById('assignDate').value = '';
    document.getElementById('submitDate').value = '';
    document.getElementById('planTime').value = '';
    document.getElementById('actualTime').value = '';
    document.getElementById('totalScore').value = '';
    document.getElementById('studentScore').value = '';
    document.getElementById('grade').value = '';
    document.getElementById('taTeacher').value = '';
    document.getElementById('markingTeacher').value = '';
    document.getElementById('analysisEditor').value = '';
    document.getElementById('improvement1').value = '';
    document.getElementById('improvement2').value = '';
    document.getElementById('improvement3').value = '';
    document.getElementById('improvement4').value = '';
    document.getElementById('improvement5').value = '';
    document.getElementById('logoSize').value = '200';
    
    // 清空错题
    mistakes = [];
    updateMistakeList();
    
    // 清空预览
    document.getElementById('pdfPreview').innerHTML = '<p class="preview-placeholder">填写完信息后，点击"生成考试报告预览"按钮预览报告</p>';
    document.getElementById('downloadBtn').style.display = 'none';
    
    console.log('✓ 测试模式已关闭，数据已清空');
}

// ==================== PDF上传功能 ====================
function initializeUploadArea() {
    const uploadArea = document.getElementById('uploadArea');
    const pdfInput = document.getElementById('pdfInput');
    const uploadStatus = document.getElementById('uploadStatus');

    // 点击上传
    uploadArea.addEventListener('click', () => pdfInput.click());

    // 拖拽上传
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handlePdfUpload(files[0]);
        }
    });

    // 文件输入
    pdfInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handlePdfUpload(e.target.files[0]);
        }
    });
}

function handlePdfUpload(file) {
    if (file.type !== 'application/pdf') {
        alert('请选择PDF文件');
        return;
    }

    uploadedPdfFile = file;
    const uploadStatus = document.getElementById('uploadStatus');
    uploadStatus.textContent = `✓ 已上传: ${file.name}`;
    uploadStatus.classList.add('show');

    // 可选：预览PDF（这里简单显示已上传）
    // 完整实现可以使用 pdf.js 库来显示预览
}

// ==================== 对话框功能 ====================
function initializeDialogs() {
    const mistakeDialog = document.getElementById('mistakeDialog');
    const downloadDialog = document.getElementById('downloadDialog');
    const addMistakeBtn = document.getElementById('addMistakeBtn');
    const downloadBtn = document.getElementById('downloadBtn');

    // 新增错题
    addMistakeBtn.addEventListener('click', () => {
        currentMistakeIndex = null;
        resetMistakeDialog();
        mistakeDialog.style.display = 'flex';
    });

    // 错题原因变化（具体问题字段现在始终显示，无需特殊处理）
    document.getElementById('mistakeReason').addEventListener('change', function() {
        // 具体问题字段对所有错误原因都是必填项
    });

    // 错题对话框按钮
    const mistakeCancelBtn = mistakeDialog.querySelector('.dialog-footer .btn-cancel');
    const mistakeSaveBtn = mistakeDialog.querySelector('.dialog-footer .btn-save');
    const mistakeCloseBtn = mistakeDialog.querySelector('.dialog-close');

    mistakeCancelBtn.addEventListener('click', () => mistakeDialog.style.display = 'none');
    mistakeCloseBtn.addEventListener('click', () => mistakeDialog.style.display = 'none');
    mistakeSaveBtn.addEventListener('click', saveMistake);

    // 下载对话框按钮
    downloadBtn.addEventListener('click', () => {
        const defaultName = generateDefaultFilename();
        document.getElementById('downloadFilename').value = defaultName;
        downloadDialog.style.display = 'flex';
    });

    const downloadCancelBtn = downloadDialog.querySelector('.dialog-footer .btn-cancel');
    const downloadConfirmBtn = downloadDialog.querySelector('.dialog-footer .btn-confirm');
    const downloadCloseBtn = downloadDialog.querySelector('.dialog-close');

    downloadCancelBtn.addEventListener('click', () => downloadDialog.style.display = 'none');
    downloadCloseBtn.addEventListener('click', () => downloadDialog.style.display = 'none');
    downloadConfirmBtn.addEventListener('click', confirmDownload);

    // 点击对话框外关闭
    mistakeDialog.addEventListener('click', (e) => {
        if (e.target === mistakeDialog) {
            mistakeDialog.style.display = 'none';
        }
    });

    downloadDialog.addEventListener('click', (e) => {
        if (e.target === downloadDialog) {
            downloadDialog.style.display = 'none';
        }
    });
}

function resetMistakeDialog() {
    document.getElementById('mistakeNumber').value = '';
    document.getElementById('mistakeDeduction').value = '';
    document.getElementById('mistakeReason').value = '';
    document.getElementById('knowledgePoint').value = '';
}

function saveMistake() {
    const number = document.getElementById('mistakeNumber').value.trim();
    const deduction = document.getElementById('mistakeDeduction').value.trim();
    const reason = document.getElementById('mistakeReason').value;
    const knowledge = document.getElementById('knowledgePoint').value.trim();

    if (!number) {
        alert('请输入错题题号');
        return;
    }

    if (!deduction) {
        alert('请输入扣分分值');
        return;
    }

    if (!reason) {
        alert('请选择错题原因');
        return;
    }

    if (!knowledge) {
        alert('请输入具体问题描述');
        return;
    }

    const mistakeItem = {
        number: number,
        deduction: parseFloat(deduction),
        reason: reason,
        knowledge: knowledge
    };

    if (currentMistakeIndex !== null) {
        mistakes[currentMistakeIndex] = mistakeItem;
    } else {
        mistakes.push(mistakeItem);
    }

    updateMistakeList();
    document.getElementById('mistakeDialog').style.display = 'none';
}

function updateMistakeList() {
    const mistakeList = document.getElementById('mistakeList');
    mistakeList.innerHTML = '';

    mistakes.forEach((mistake, index) => {
        const item = document.createElement('div');
        item.className = 'mistake-item';

        const reasonText = reasonMap[mistake.reason];
        const knowledgeText = mistake.knowledge ? ` (${mistake.knowledge})` : '';

        item.innerHTML = `
            <div class="mistake-item-info">
                <div class="mistake-number">${mistake.number} <span class="deduction-badge">-${mistake.deduction}分</span></div>
                <div class="mistake-reason">${reasonText}${knowledgeText}</div>
            </div>
            <button class="mistake-delete" onclick="deleteMistake(${index})">删除</button>
        `;
        mistakeList.appendChild(item);
    });
}

function deleteMistake(index) {
    mistakes.splice(index, 1);
    updateMistakeList();
}

function generateDefaultFilename() {
    const studentName = document.getElementById('studentName').value || '学生';
    const submitDate = document.getElementById('submitDate').value || new Date().toISOString().split('T')[0];
    return `进步空间_${studentName}_模考报告_${submitDate}`;
}

function confirmDownload() {
    const filename = document.getElementById('downloadFilename').value || generateDefaultFilename();
    downloadReport(filename);
    document.getElementById('downloadDialog').style.display = 'none';
}

// ==================== Logo上传 ====================
function initializeLogoUpload() {
    const logoUploadArea = document.getElementById('logoUploadArea');
    const logoInput = document.getElementById('logoInput');
    const logoPreview = document.getElementById('logoPreview');
    const logoImage = document.getElementById('logoImage');

    // 点击上传区域
    logoUploadArea.addEventListener('click', () => {
        logoInput.click();
    });

    // 文件选择
    logoInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleLogoUpload(e.target.files[0]);
        }
    });

    // 拖拽上传
    logoUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        logoUploadArea.style.borderColor = '#667eea';
        logoUploadArea.style.background = '#f0f3ff';
    });

    logoUploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        logoUploadArea.style.borderColor = '#ddd';
        logoUploadArea.style.background = '#fafafa';
    });

    logoUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        logoUploadArea.style.borderColor = '#ddd';
        logoUploadArea.style.background = '#fafafa';
        
        if (e.dataTransfer.files.length > 0) {
            handleLogoUpload(e.dataTransfer.files[0]);
        }
    });
}

function handleLogoUpload(file) {
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        logoImageData = e.target.result;
        document.getElementById('logoImage').src = logoImageData;
        document.getElementById('logoPreview').style.display = 'block';
    };
    reader.readAsDataURL(file);
}

function loadDefaultLogo() {
    // 加载默认logo
    const defaultLogoPath = 'img/default logo.png';
    fetch(defaultLogoPath)
        .then(response => response.blob())
        .then(blob => {
            const reader = new FileReader();
            reader.onload = function(e) {
                logoImageData = e.target.result;
                document.getElementById('logoImage').src = logoImageData;
                document.getElementById('logoPreview').style.display = 'block';
            };
            reader.readAsDataURL(blob);
        })
        .catch(error => {
            console.log('默认logo加载失败，将不显示logo');
        });
}

// ==================== 生成报告 ====================
function initializeGenerateBtn() {
    document.getElementById('generateBtn').addEventListener('click', generateReport);
}

async function generateReport() {
    // 验证基本信息
    const studentName = document.getElementById('studentName').value.trim();
    const testName = document.getElementById('testName').value.trim();
    const studentScore = document.getElementById('studentScore').value;
    const grade = document.getElementById('grade').value;

    if (!studentName || !testName || !studentScore || !grade) {
        alert('请填写完整的基本信息（学生姓名、试卷名称、学生得分、对应等第）');
        return;
    }

    // 生成报告HTML（分别生成第一页和后续页）
    const report1 = generateFirstPageHTML();
    const report2Pages = generateSecondPageHTML(); // 现在返回页面数组

    // 显示预览（合并内容）
    const pdfPreview = document.getElementById('pdfPreview');
    pdfPreview.innerHTML = report1 + report2Pages.join('');

    // 等待DOM更新，然后生成饼图
    setTimeout(() => {
        renderReasonChart();
    }, 100);

    // 显示下载按钮
    document.getElementById('downloadBtn').style.display = 'block';
}

function generateFirstPageHTML() {
    const data = collectFormData();

    let html = '';
    
    // 根据等第确定配色方案
    let themeColor = '#667eea'; // 默认颜色
    let gradientColor1 = '#667eea';
    let gradientColor2 = '#764ba2';
    let textAccentColor = '#667eea';
    
    if (data.grade === 'A*') {
        // 金色主题
        themeColor = '#FFD700';
        gradientColor1 = '#f9e42bff';
        gradientColor2 = '#FFB300';
        textAccentColor = '#FFD700';
    } else if (data.grade === 'A') {
        // 绿色主题
        themeColor = '#2bd34f';
        gradientColor1 = '#2bd34f';
        gradientColor2 = '#1fa83d';
        textAccentColor = '#2bd34f';
    } else if (data.grade === 'B') {
        // 蓝色主题
        themeColor = '#4ECDC4';
        gradientColor1 = '#4ECDC4';
        gradientColor2 = '#3ba8a0';
        textAccentColor = '#4ECDC4';
    } else if (data.grade === 'C' || data.grade === 'D' || data.grade === 'E' || data.grade === 'U') {
        // 橙红色主题
        themeColor = '#ff6b6b';
        gradientColor1 = '#ff6b6b';
        gradientColor2 = '#ee5a52';
        textAccentColor = '#ff6b6b';
    }
    
    // 根据等第添加额外文字
    let gradeText = data.grade;
    if (data.grade === 'A*') {
        gradeText += `<div style="font-size: 24px; font-weight: 700; color: white; margin-top: 8px; letter-spacing: 1px;">EXCELLENT</div>`;
    } else if (data.grade === 'A') {
        gradeText += `<div style="font-size: 24px; font-weight: 700; color: white; margin-top: 8px; letter-spacing: 1px;">GOOD</div>`;
    } else if (data.grade === 'B') {
        gradeText += `<div style="font-size: 24px; font-weight: 700; color: white; margin-top: 8px; letter-spacing: 1px;">TRY HARDER</div>`;
    } else if (data.grade === 'C' || data.grade === 'D' || data.grade === 'E' || data.grade === 'U') {
        gradeText += `<div style="font-size: 24px; font-weight: 700; color: white; margin-top: 8px; letter-spacing: 1px;">WE NEED TO TALK</div>`;
    }

    // 第一页：考试基本信息（独立页面）
    html += `
        <div class="report-page" id="page1">
            ${logoImageData ? `<div class="logo-container">
                <img src="${logoImageData}" alt="Logo" style="width: ${data.logoSize}px; height: auto;">
            </div>` : ''}
            <div class="report-title" style="border-bottom: 3px solid ${themeColor};">
                <h1>${data.studentName} - ${data.testName}</h1>
                <p style="font-size: 16px; font-weight: 600;">学生模考报告</p>
            </div>

            <div class="score-section" style="background: linear-gradient(135deg, ${gradientColor1} 0%, ${gradientColor2} 100%);">
                <div class="score-display">
                    <div>
                        <div class="score-large">${data.studentScore}/${data.totalScore}</div>
                        <div class="score-label"></div>
                    </div>
                    <div>
                        <div class="grade-display">${gradeText}</div>
                        <div class="score-label"></div>
                    </div>
                </div>
            </div>

            <div class="info-grid">
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">学生姓名</div>
                    <div class="info-item-value">${data.studentName}</div>
                </div>
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">卷面总分</div>
                    <div class="info-item-value">${data.totalScore} 分</div>
                </div>
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">布置日期</div>
                    <div class="info-item-value">${data.assignDate || '-'}</div>
                </div>
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">提交日期</div>
                    <div class="info-item-value">${data.submitDate || '-'}</div>
                </div>
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">规定用时</div>
                    <div class="info-item-value">${data.planTime || '-'} 分钟</div>
                </div>
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">实际用时</div>
                    <div class="info-item-value">${data.actualTime || '-'} 分钟</div>
                </div>
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">批改老师</div>
                    <div class="info-item-value">${data.markingTeacher || '-'}</div>
                </div>
                <div class="info-item" style="border-left: 4px solid ${themeColor};">
                    <div class="info-item-label">助教老师</div>
                    <div class="info-item-value">${data.taTeacher || '-'}</div>
                </div>
            </div>
        </div>
    `;

    return html;
}

function generateSecondPageHTML() {
    const data = collectFormData();
    const pages = [];
    
    // 根据等第确定配色方案（与第一页保持一致）
    let themeColor = '#667eea'; // 默认颜色
    let gradientColor1 = '#667eea';
    let gradientColor2 = '#764ba2';
    
    if (data.grade === 'A*') {
        themeColor = '#FFD700';
        gradientColor1 = '#f9e42bff';
        gradientColor2 = '#FFB300';
    } else if (data.grade === 'A') {
        themeColor = '#2bd34f';
        gradientColor1 = '#2bd34f';
        gradientColor2 = '#1fa83d';
    } else if (data.grade === 'B') {
        themeColor = '#4ECDC4';
        gradientColor1 = '#4ECDC4';
        gradientColor2 = '#3ba8a0';
    } else if (data.grade === 'C' || data.grade === 'D' || data.grade === 'E' || data.grade === 'U') {
        themeColor = '#ff4c4cff';
        gradientColor1 = '#ff6b6b';
        gradientColor2 = '#ee5a52';
    }
    
    // 错题部分
    if (mistakes.length === 0) {
        let html = `<div class="report-page page2-first">
            <div class="mistakes-section">
                <h2 style="border-bottom: 2px solid ${themeColor};">错题选择与归因</h2>
                <p style="color: #999; font-size: 14px;">暂无错题记录</p>
            </div>
        `;
        
        if (data.analysis) {
            html += `
                <div class="summary-section">
                    <h2 style="border-bottom: 2px solid ${themeColor};">考试结果分析与建议</h2>
                    <div class="summary-content">${escapeHtml(data.analysis)}</div>
                </div>
            `;
        }
        
        html += `</div>`;
        pages.push(html);
        return pages;
    }

    // 生成所有错题卡片的HTML
    // 定义错误原因对应的颜色（按严重程度：轻→重）
    const reasonColors = {
        'calculation': '#17a2b8ff',   // 蓝绿色 - 提示级（最轻微）
        'reading': '#ffc107ff',       // 金黄色 - 注意级
        'understanding': '#fd7e14ff',  // 橙色 - 警告级
        'knowledge': '#dc3545ff'      // 红色 - 危险级（最严重）
    };
    
    const mistakeHtmlArray = mistakes.map(mistake => `
        <div class="mistake-card">
            <div class="mistake-card-header">
                <span class="mistake-card-number">${mistake.number}</span>
                <span class="mistake-card-reason" style="background-color: ${reasonColors[mistake.reason]}; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">${reasonMap[mistake.reason]}</span>
                <span class="mistake-card-deduction">-${mistake.deduction}分</span>
            </div>
            ${mistake.knowledge ? `<div class="mistake-card-knowledge">知识点：${mistake.knowledge}</div>` : ''}
        </div>
    `);

    // 生成饼图和汇总HTML
    const reasonDeduction = calculateReasonDeduction();
    const reasonLabels = {
        'calculation': '计算粗心',
        'reading': '审题不清',
        'understanding': '题目读不懂',
        'knowledge': '知识点遗忘'
    };
    
    const colorMap = {
        'knowledge': '#dc3545',      // 红色 - 最严重
        'understanding': '#fd7e14',  // 橙色 - 严重
        'reading': '#ffc107',        // 金黄色 - 注意
        'calculation': '#17a2b8'     // 蓝绿色 - 轻微
    };
    
    let deductionSummaryHtml = `<div class="deduction-summary">`;
    const reasonOrder = ['knowledge', 'understanding', 'reading', 'calculation'];
    for (const reason of reasonOrder) {
        const deduction = reasonDeduction[reason];
        if (deduction > 0) {
            const bgColor = colorMap[reason];
            deductionSummaryHtml += `
                <div class="deduction-item" style="border-left: 4px solid ${bgColor};">
                    <span class="deduction-label">${reasonLabels[reason]}</span>
                    <span class="deduction-value">${deduction}分</span>
                </div>
            `;
        }
    }
    deductionSummaryHtml += `</div>`;

    // 构建第一页（包含饼图、汇总和部分错题）
    let firstPageContent = `
        <div class="mistakes-section">
            <h2 style="border-bottom: 2px solid ${themeColor};">错题选择与归因</h2>
            <div class="charts-wrapper">
                <div class="chart-container chart-pie">
                    <h3 class="chart-title">扣分分布</h3>
                    <canvas id="reasonChart"></canvas>
                </div>
                ${deductionSummaryHtml}
            </div>
    `;

    // 计算第一页能放下多少个错题卡片
    // 保守估算：第一页只放2个错题，避免内容溢出
    // 饼图(~450px) + 汇总(~120px) + 标题(~60px) + 2个错题(~240px) = ~870px，留有余地
    const mistakesOnFirstPage = Math.min(mistakes.length, 4);
    
    // 添加第一页的错题
    const firstPageMistakes = mistakeHtmlArray.slice(0, mistakesOnFirstPage).join('');
    firstPageContent += firstPageMistakes + '</div>';

    let firstPageHtml = `<div class="report-page page2-first">${firstPageContent}</div>`;
    pages.push(firstPageHtml);

    // 处理剩余的错题（从mistakesOnFirstPage开始）
    if (mistakeHtmlArray.length > mistakesOnFirstPage) {
        const remainingMistakes = mistakeHtmlArray.slice(mistakesOnFirstPage);
        
        // 后续页面的可用高度（约1043px = 297mm - 80px padding）
        // 考虑标题(~60px) + 错题卡片，每个错题卡片估算120px（包含具体问题文字）
        // 保守估算：每页最多4个错题
        const mistakesPerSubsequentPage = 8;
        
        // 分页处理剩余错题
        for (let i = 0; i < remainingMistakes.length; i += mistakesPerSubsequentPage) {
            const pageEndIndex = Math.min(i + mistakesPerSubsequentPage, remainingMistakes.length);
            const pageMistakes = remainingMistakes.slice(i, pageEndIndex).join('');
            
            let pageHtml = `<div class="report-page page2-subsequent">
                <div class="mistakes-section">
                    <h2 style="margin-bottom: 20px; border-bottom: 2px solid ${themeColor};">错题选择与归因（续）</h2>
                    ${pageMistakes}
                </div>
            </div>`;
            pages.push(pageHtml);
        }
    }

    // 估算summary卡片高度的辅助函数
    function estimateCardHeight(text) {
        // 卡片的 padding: 20px (上) + 20px (下) = 40px
        const cardPadding = 40;
        
        // 卡片的 margin-bottom = 15px
        const cardMargin = 15;
        
        // 文本的 line-height: 1.8, font-size: 16px => 每行 28.8px
        const lineHeight = 28.8;
        
        // 卡片内容区域宽度估算：
        // 页面宽度 794px - 页面padding 80px - 卡片padding 40px = 674px
        const contentWidth = 674;
        
        // 更保守的字符宽度估算（中文字符较宽）
        const avgCharWidth = 10; // 从12改为10，更保守
        const charsPerLine = Math.floor(contentWidth / avgCharWidth); // 约67个字符
        
        // 统计显式换行符
        const newlineCount = (text.match(/\n/g) || []).length;
        const explicitLines = newlineCount + 1;
        
        // 移除换行符后计算剩余文本的自动换行
        const textWithoutNewlines = text.replace(/\n/g, '');
        const autoWrapLines = Math.ceil(textWithoutNewlines.length / charsPerLine);
        
        // 总行数 = 显式行数 + 自动换行行数 - 1（因为最后一个显式行可能也需要自动换行）
        const totalLines = explicitLines + autoWrapLines - 1;
        
        // 文本内容总高度
        const textHeight = totalLines * lineHeight;
        
        // 添加10%的安全余量
        const safetyMargin = textHeight * 0.1;
        
        // 卡片总高度 = padding + 文本高度 + 安全余量 + margin
        return cardPadding + textHeight + safetyMargin + cardMargin;
    }

    // 添加总结页面（根据卡片高度动态分页）
    if (data.analysis) {
        // 按空行分割文本成多个段落
        const analysisSegments = data.analysis.split('\n\n').filter(seg => seg.trim());
        
        // A4页面高度 = 297mm ≈ 1123px
        // 页面 padding = 40px (上) + 40px (下) = 80px
        // 可用内容高度 = 1123 - 80 = 1043px
        const pageContentHeight = 1043;
        
        // summary-section 的 margin-top(30px) + padding-top(30px) = 60px
        const sectionTopSpace = 60;
        
        // h2 标题：font-size(20px) + margin-bottom(20px) + padding-bottom(10px) + border(2px) ≈ 52px
        const titleHeight = 52;
        
        // 底部预留空间，避免内容太接近边缘
        const bottomMargin = 30;
        
        // 第一页可用高度 = 总高度 - section上边距 - 标题高度 - 底部边距
        const firstPageAvailable = pageContentHeight - sectionTopSpace - titleHeight - bottomMargin;
        
        // 后续页可用高度（包含"续"标题，但没有section上边距因为是延续）
        const subsequentPageAvailable = pageContentHeight - titleHeight - 20 - bottomMargin;
        
        let currentPageCards = [];
        let currentPageHeight = 0;
        let isFirstPage = true;
        
        for (let i = 0; i < analysisSegments.length; i++) {
            const segment = analysisSegments[i];
            const cardHtml = `<div class="summary-card">
                <div class="summary-card-border" style="background: linear-gradient(to bottom, ${gradientColor1} 0%, ${gradientColor2} 100%);"></div>
                <div class="summary-card-content">${escapeHtml(segment)}</div>
            </div>`;
            
            const cardHeight = estimateCardHeight(segment);
            const availableHeight = isFirstPage ? firstPageAvailable : subsequentPageAvailable;
            
            // 如果当前卡片加入后超过页面高度，且当前页已有内容，则创建新页
            if (currentPageHeight + cardHeight > availableHeight && currentPageCards.length > 0) {
                // 保存当前页
                const pageTitle = isFirstPage ? 
                    `<h2 style="border-bottom: 2px solid ${themeColor};">考试结果分析</h2>` :
                    `<h2 style="border-bottom: 2px solid ${themeColor}; margin-top: 20px; margin-bottom: 20px;">考试结果分析（续）</h2>`;
                
                let pageHtml = `<div class="report-page page2-summary">
                    ${isFirstPage ? '<div class="summary-section">' : '<div>'}
                        ${pageTitle}
                        ${currentPageCards.join('')}
                    </div>
                </div>`;
                pages.push(pageHtml);
                
                // 重置当前页
                currentPageCards = [];
                currentPageHeight = 0;
                isFirstPage = false;
            }
            
            // 添加卡片到当前页
            currentPageCards.push(cardHtml);
            currentPageHeight += cardHeight;
        }
        
        // 保存最后一页
        if (currentPageCards.length > 0) {
            const pageTitle = isFirstPage ? 
                `<h2 style="border-bottom: 2px solid ${themeColor};">考试结果分析</h2>` :
                `<h2 style="border-bottom: 2px solid ${themeColor}; margin-top: 20px; margin-bottom: 20px;">考试结果分析（续）</h2>`;
            
            let pageHtml = `<div class="report-page page2-summary">
                ${isFirstPage ? '<div class="summary-section">' : '<div>'}
                    ${pageTitle}
                    ${currentPageCards.join('')}
                </div>
            </div>`;
            pages.push(pageHtml);
        }
    }
    
    if (data.improvement && (data.improvement.q1 || data.improvement.q2 || data.improvement.q3 || data.improvement.q4 || data.improvement.q5)) {
        // 结构化问答标题
        const questions = [
            { title: '1. 基础知识突破', content: data.improvement.q1 },
            { title: '2. 学习习惯改善', content: data.improvement.q2 },
            { title: '3. 答题规范提升', content: data.improvement.q3 },
            { title: '4. 学习计划', content: data.improvement.q4 },
            { title: '5. 其他建议', content: data.improvement.q5 }
        ];
        
        // 过滤掉空内容的问题
        const validQuestions = questions.filter(q => q.content && q.content.trim());
        
        // A4页面高度 = 297mm ≈ 1123px
        // 页面 padding = 40px (上) + 40px (下) = 80px
        // 可用内容高度 = 1123 - 80 = 1043px
        const pageContentHeight = 1043;
        
        // summary-section 的 margin-top(30px) + padding-top(30px) = 60px
        const sectionTopSpace = 60;
        
        // h2 标题：font-size(20px) + margin-bottom(20px) + padding-bottom(10px) + border(2px) ≈ 52px
        const titleHeight = 52;
        
        // 底部预留空间，避免内容太接近边缘
        const bottomMargin = 30;
        
        // 第一页可用高度 = 总高度 - section上边距 - 标题高度 - 底部边距
        const firstPageAvailable = pageContentHeight - sectionTopSpace - titleHeight - bottomMargin;
        
        // 后续页可用高度（包含"续"标题，但没有section上边距因为是延续）
        const subsequentPageAvailable = pageContentHeight - titleHeight - 20 - bottomMargin;
        
        let currentPageCards = [];
        let currentPageHeight = 0;
        let isFirstPage = true;
        
        for (let i = 0; i < validQuestions.length; i++) {
            const question = validQuestions[i];
            const cardHtml = `<div class="summary-card">
                <div class="summary-card-border" style="background: linear-gradient(to bottom, ${gradientColor1} 0%, ${gradientColor2} 100%);"></div>
                <div class="summary-card-content" style="white-space: normal;">
                    <div style="font-weight: 600; color: ${themeColor}; margin-bottom: 8px; line-height: 1.8;">${question.title}</div>
                    <div style="white-space: pre-wrap; line-height: 1.8;">${escapeHtml(question.content)}</div>
                </div>
            </div>`;
            
            const cardHeight = estimateCardHeight(question.title + '\n' + question.content);
            const availableHeight = isFirstPage ? firstPageAvailable : subsequentPageAvailable;
            
            // 如果当前卡片加入后超过页面高度，且当前页已有内容，则创建新页
            if (currentPageHeight + cardHeight > availableHeight && currentPageCards.length > 0) {
                // 保存当前页
                const pageTitle = isFirstPage ? 
                    `<h2 style="border-bottom: 2px solid ${themeColor};">提升建议与计划</h2>` :
                    `<h2 style="border-bottom: 2px solid ${themeColor}; margin-top: 20px; margin-bottom: 20px;">提升建议与计划（续）</h2>`;
                
                let pageHtml = `<div class="report-page page2-summary">
                    ${isFirstPage ? '<div class="summary-section">' : '<div>'}
                        ${pageTitle}
                        ${currentPageCards.join('')}
                    </div>
                </div>`;
                pages.push(pageHtml);
                
                // 重置当前页
                currentPageCards = [];
                currentPageHeight = 0;
                isFirstPage = false;
            }
            
            // 添加卡片到当前页
            currentPageCards.push(cardHtml);
            currentPageHeight += cardHeight;
        }
        
        // 保存最后一页
        if (currentPageCards.length > 0) {
            const pageTitle = isFirstPage ? 
                `<h2 style="border-bottom: 2px solid ${themeColor};">提升建议与计划</h2>` :
                `<h2 style="border-bottom: 2px solid ${themeColor}; margin-top: 20px; margin-bottom: 20px;">提升建议与计划（续）</h2>`;
            
            let pageHtml = `<div class="report-page page2-summary">
                ${isFirstPage ? '<div class="summary-section">' : '<div>'}
                    ${pageTitle}
                    ${currentPageCards.join('')}
                </div>
            </div>`;
            pages.push(pageHtml);
        }
    }

    return pages;
}

// 计算各个错误原因的扣分总值
function calculateReasonDeduction() {
    const reasonDeduction = {
        'calculation': 0,
        'reading': 0,
        'understanding': 0,
        'knowledge': 0
    };
    
    mistakes.forEach(mistake => {
        if (reasonDeduction.hasOwnProperty(mistake.reason)) {
            reasonDeduction[mistake.reason] += mistake.deduction;
        }
    });
    
    return reasonDeduction;
}

// 计算需要的页数（根据内容高度）
function calculateRequiredPages(contentHtml) {
    // 创建临时容器来测量高度
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'absolute';
    tempContainer.style.visibility = 'hidden';
    tempContainer.style.width = '210mm';
    tempContainer.style.padding = '40px';
    tempContainer.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    tempContainer.innerHTML = contentHtml;
    
    document.body.appendChild(tempContainer);
    
    // 测量高度
    const contentHeight = tempContainer.offsetHeight;
    
    // 移除临时容器
    document.body.removeChild(tempContainer);
    
    // A4页面高度（mm） = 297，加上页边距
    // 1mm ≈ 3.78px，所以 297mm ≈ 1123px
    // 减去页边距（40px * 2 = 80px）= 1043px
    const pageHeightPx = 1043;
    
    // 第一页需要留出饼图空间（约450px），所以第一页可用高度较小
    const firstPageHeight = 500; // 保守估计，留出饼图空间
    const subsequentPageHeight = 1043; // 后续页面充分利用空间
    
    let requiredPages = 1;
    let remainingHeight = contentHeight;
    
    // 第一页
    if (contentHeight > firstPageHeight) {
        remainingHeight -= firstPageHeight;
        // 计算后续页数
        requiredPages += Math.ceil(remainingHeight / subsequentPageHeight);
    }
    
    return Math.max(1, requiredPages);
}

function collectFormData() {
    return {
        studentName: document.getElementById('studentName').value || '未填写',
        testName: document.getElementById('testName').value || '未填写',
        assignDate: document.getElementById('assignDate').value || '',
        submitDate: document.getElementById('submitDate').value || '',
        planTime: document.getElementById('planTime').value || '',
        actualTime: document.getElementById('actualTime').value || '',
        totalScore: document.getElementById('totalScore').value || '',
        studentScore: document.getElementById('studentScore').value || 0,
        grade: document.getElementById('grade').value || '-',
        taTeacher: document.getElementById('taTeacher').value || '',
        markingTeacher: document.getElementById('markingTeacher').value || '',
        analysis: document.getElementById('analysisEditor').value || '',
        improvement: {
            q1: document.getElementById('improvement1').value || '',
            q2: document.getElementById('improvement2').value || '',
            q3: document.getElementById('improvement3').value || '',
            q4: document.getElementById('improvement4').value || '',
            q5: document.getElementById('improvement5').value || ''
        },
        logoSize: parseInt(document.getElementById('logoSize').value) || 200
    };
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 渲染错误原因饼图
function renderReasonChart() {
    const chartCanvas = document.getElementById('reasonChart');
    if (!chartCanvas) return;

    const reasonDeduction = calculateReasonDeduction();
    
    // 准备饼图数据
    const labels = [];
    const data = [];
    const colors = [];
    const reasonNames = {
        'knowledge': '知识点遗忘',
        'understanding': '题目读不懂',
        'reading': '审题不清',
        'calculation': '计算粗心'
    };
    const colorMap = {
        'knowledge': '#dc3545',      // 红色 - 最严重
        'understanding': '#fd7e14',  // 橙色 - 严重
        'reading': '#ffc107',        // 金黄色 - 注意
        'calculation': '#17a2b8'     // 蓝绿色 - 轻微
    };
    
    // 按照指定的顺序来排列数据
    const reasonOrder = ['knowledge', 'understanding', 'reading', 'calculation'];
    for (const reason of reasonOrder) {
        if (reasonDeduction[reason] && reasonDeduction[reason] > 0) {
            labels.push(reasonNames[reason]);
            data.push(reasonDeduction[reason]);
            colors.push(colorMap[reason]);
        }
    }

    // 如果没有数据，不显示饼图
    if (data.length === 0) {
        chartCanvas.style.display = 'none';
        return;
    }

    // 创建饼图
    const ctx = chartCanvas.getContext('2d');
    
    // 销毁已有的图表
    if (chartCanvas.chart) {
        chartCanvas.chart.destroy();
    }

    chartCanvas.chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 12
                        },
                        padding: 15,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return label + ': ' + value + '分 (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

function renderReasonBarChart(reasonDeduction) {
    const chartCanvas = document.getElementById('reasonBarChart');
    if (!chartCanvas) return;

    // 准备柱状图数据
    const labels = [];
    const data = [];
    const colors = [];
    const reasonNames = {
        'knowledge': '知识点遗忘',
        'understanding': '题目读不懂',
        'reading': '审题不清',
        'calculation': '计算粗心'
    };
    const colorMap = {
        'knowledge': '#dc3545',      // 红色 - 最严重
        'understanding': '#fd7e14',  // 橙色 - 严重
        'reading': '#ffc107',        // 金黄色 - 注意
        'calculation': '#17a2b8'     // 蓝绿色 - 轻微
    };
    
    // 按照指定的顺序来排列数据
    const reasonOrder = ['knowledge', 'understanding', 'reading', 'calculation'];
    for (const reason of reasonOrder) {
        if (reasonDeduction[reason] && reasonDeduction[reason] > 0) {
            labels.push(reasonNames[reason]);
            data.push(reasonDeduction[reason]);
            colors.push(colorMap[reason]);
        }
    }

    // 如果没有数据，不显示图表
    if (data.length === 0) {
        chartCanvas.style.display = 'none';
        return;
    }

    // 创建柱状图
    const ctx = chartCanvas.getContext('2d');
    
    // 销毁已有的图表
    if (chartCanvas.chart) {
        chartCanvas.chart.destroy();
    }

    chartCanvas.chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '扣分',
                data: data,
                backgroundColor: colors,
                borderColor: colors,
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '扣分: ' + context.parsed.x + '分';
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        font: {
                            size: 11
                        }
                    },
                    title: {
                        display: true,
                        text: '扣分（分）',
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    ticks: {
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

// ====================下载PDF ====================
async function downloadReport(filename) {
    try {
        // 显示下载进度提示
        const originalText = document.getElementById('downloadBtn').textContent;
        document.getElementById('downloadBtn').textContent = '生成中...';
        document.getElementById('downloadBtn').disabled = true;

        // 临时改变所有report-page的overflow为hidden，用于PDF生成
        const reportPages = document.querySelectorAll('.report-page');
        const originalOverflowValues = [];
        const originalMaxHeights = [];
        reportPages.forEach(page => {
            originalOverflowValues.push(page.style.overflow);
            originalMaxHeights.push(page.style.maxHeight);
            page.style.overflow = 'hidden';
            page.style.maxHeight = '297mm';
        });

        const { jsPDF } = window.jspdf;
        const imgWidth = 210; // A4宽度（毫米）
        const pageHeight = 295; // A4高度（毫米）

        const pdf = new jsPDF('p', 'mm', 'a4');

        // 步骤1: 单独渲染第一页
        const page1Element = document.getElementById('page1');
        const canvas1 = await html2canvas(page1Element, {
            scale: 1.75,
            logging: false,
            backgroundColor: '#ffffff',
            allowTaint: true,
            useCORS: true,
            windowHeight: page1Element.scrollHeight
        });

        const imgData1 = canvas1.toDataURL('image/jpeg', 0.92);
        const imgHeight1 = canvas1.height * imgWidth / canvas1.width;

        // 添加第一页
        pdf.addImage(imgData1, 'JPEG', 0, 0, imgWidth, imgHeight1);

        // 步骤2: 处理所有的报告页面（第二页开始）
        
        for (let i = 1; i < reportPages.length; i++) {
            const pageElement = reportPages[i];
            
            // 将Chart转换为静态图片（如果存在）
            const chartCanvas = pageElement.querySelector('canvas[id="reasonChart"]');
            if (chartCanvas && chartCanvas.chart) {
                const chartImage = chartCanvas.toDataURL('image/png');
                chartCanvas.dataset.chartImage = chartImage;
            }

            const canvas = await html2canvas(pageElement, {
                scale: 1.75,
                logging: false,
                backgroundColor: '#ffffff',
                allowTaint: true,
                useCORS: true,
                windowHeight: pageElement.scrollHeight
            });

            const imgData = canvas.toDataURL('image/jpeg', 0.92);
            const imgHeight = canvas.height * imgWidth / canvas.width;
            
            // 添加页面（HTML已经分页，每个report-page就是一页）
            pdf.addPage();
            pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
        }

        // 步骤3: 添加上传的PDF答卷
        if (uploadedPdfFile) {
            try {
                const arrayBuffer = await uploadedPdfFile.arrayBuffer();
                const uploadedPdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

                // 逐页添加上传的PDF
                for (let pageNum = 1; pageNum <= uploadedPdf.numPages; pageNum++) {
                    const page = await uploadedPdf.getPage(pageNum);
                    const scale = 2;
                    const viewport = page.getViewport({ scale: scale });

                    // 创建canvas
                    const pageCanvas = document.createElement('canvas');
                    const context = pageCanvas.getContext('2d');
                    pageCanvas.width = viewport.width;
                    pageCanvas.height = viewport.height;

                    // 渲染页面
                    await page.render({
                        canvasContext: context,
                        viewport: viewport
                    }).promise;

                    // 转换为图片数据URL
                    const pageImgData = pageCanvas.toDataURL('image/png');
                    const pageImgHeight = viewport.height * imgWidth / viewport.width;

                    // 添加新页面
                    pdf.addPage();
                    pdf.addImage(pageImgData, 'PNG', 0, 0, imgWidth, pageImgHeight);
                }
            } catch (error) {
                console.error('合并PDF答卷失败:', error);
                alert('警告：答卷PDF合并失败，仅保存报告部分');
            }
        }

        // 下载
        pdf.save(`${filename}.pdf`);
        alert('报告已成功下载！');

        // 恢复按钮状态和overflow属性
        document.getElementById('downloadBtn').textContent = originalText;
        document.getElementById('downloadBtn').disabled = false;
        
        // 恢复overflow和maxHeight属性
        reportPages.forEach((page, index) => {
            page.style.overflow = originalOverflowValues[index];
            page.style.maxHeight = originalMaxHeights[index];
        });
    } catch (error) {
        console.error('生成PDF失败:', error);
        alert('生成PDF失败，请重试');
        document.getElementById('downloadBtn').disabled = false;
        
        // 即使出错也要恢复overflow和maxHeight属性
        reportPages.forEach((page, index) => {
            page.style.overflow = originalOverflowValues[index];
            page.style.maxHeight = originalMaxHeights[index];
        });
    }
}

// ==================== 工具函数 ====================
function formatDate(date) {
    if (!date) return '';
    return new Date(date).toLocaleDateString('zh-CN');
}
