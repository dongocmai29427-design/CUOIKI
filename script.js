// Hàm phân tích tài chính chính
let allCompaniesData = [];

// Load dữ liệu từ file JSON khi trang được tải
document.addEventListener('DOMContentLoaded', function() {
    loadDataFromFile();
    
    // Cho phép nhấn Enter để phân tích
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                analyzeFinancials();
            }
        });
    });
});

// Load dữ liệu từ JSON nhúng sẵn trong trang
function loadDataFromFile() {
    const inlineData = document.getElementById('inlineData');
    if (!inlineData) {
        console.log('⚠️ Không tìm thấy dữ liệu nhúng trong trang.');
        return;
    }

    try {
        const data = JSON.parse(inlineData.textContent);
        allCompaniesData = data.data;
        populateCompanySelect();
        createCheckboxList();
        console.log('✅ Đã load ' + allCompaniesData.length + ' công ty từ dữ liệu nhúng.');
    } catch (error) {
        console.log('⚠️ Không thể phân tích dữ liệu nhúng:', error);
    }
}

// Điền danh sách công ty vào dropdown
function populateCompanySelect() {
    const select = document.getElementById('companySelect');
    allCompaniesData.forEach((company, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.text = company.companyName + ' (ID: ' + company.id + ')';
        select.appendChild(option);
    });
}

// Load dữ liệu công ty khi chọn từ dropdown
function loadCompanyData() {
    const selectIndex = document.getElementById('companySelect').value;
    if (selectIndex === '') {
        resetForm();
        return;
    }

    const company = allCompaniesData[selectIndex];
    
    // Chuẩn hóa dữ liệu: lấy giá trị tuyệt đối nếu âm, thêm offset để tránh 0
    const normalizeValue = (val) => {
        const absVal = Math.abs(val);
        return absVal < 0.1 ? 1000 : absVal * 1000; // Nhân 1000 để scale hợp lý
    };
    
    const totalAssets = normalizeValue(company.totalAssets);
    const totalLiabilities = normalizeValue(company.totalLiabilities);
    const equity = totalAssets - totalLiabilities;
    const revenue = normalizeValue(company.revenue);
    const operatingExpenses = normalizeValue(company.operatingExpenses);
    const netIncome = company.netIncome < 0 ? -normalizeValue(company.netIncome) : normalizeValue(company.netIncome);
    
    document.getElementById('totalAssets').value = totalAssets.toFixed(2);
    document.getElementById('totalLiabilities').value = totalLiabilities.toFixed(2);
    document.getElementById('equity').value = equity.toFixed(2);
    document.getElementById('revenue').value = revenue.toFixed(2);
    document.getElementById('operatingCost').value = operatingExpenses.toFixed(2);
    document.getElementById('netIncome').value = netIncome.toFixed(2);
    document.getElementById('currentAssets').value = (totalAssets * 0.4).toFixed(2);
    document.getElementById('currentLiabilities').value = (totalLiabilities * 0.5).toFixed(2);
    
    // Tự động phân tích
    analyzeFinancials();
}

// Phân tích dữ liệu hiện tại
function analyzeFinancials() {
    // Lấy dữ liệu từ form
    const totalAssets = parseFloat(document.getElementById('totalAssets').value) || 0;
    const totalLiabilities = parseFloat(document.getElementById('totalLiabilities').value) || 0;
    const equity = parseFloat(document.getElementById('equity').value) || 0;
    const revenue = parseFloat(document.getElementById('revenue').value) || 0;
    const operatingCost = parseFloat(document.getElementById('operatingCost').value) || 0;
    const netIncome = parseFloat(document.getElementById('netIncome').value) || 0;
    const currentAssets = parseFloat(document.getElementById('currentAssets').value) || 0;
    const currentLiabilities = parseFloat(document.getElementById('currentLiabilities').value) || 0;

    // Kiểm tra dữ liệu
    if (totalAssets <= 0) {
        alert('Vui lòng nhập dữ liệu tài chính hợp lệ!');
        return;
    }

    // Tính toán các chỉ số
    const metrics = calculateMetrics(
        totalAssets, totalLiabilities, equity, revenue, 
        operatingCost, netIncome, currentAssets, currentLiabilities
    );

    // Hiển thị kết quả
    displayResults(metrics);

    // Đánh giá rủi ro
    const risks = assessRisks(metrics);
    displayRisks(risks);

    // Đưa ra khuyến nghị
    const recommendations = generateRecommendations(metrics, risks);
    displayRecommendations(recommendations);

    // Tính điểm sức khỏe tài chính
    const healthScore = calculateHealthScore(metrics, risks);
    displayHealthScore(healthScore);
}

// Tính toán các chỉ số tài chính
function calculateMetrics(totalAssets, totalLiabilities, equity, revenue, operatingCost, netIncome, currentAssets, currentLiabilities) {
    return {
        // Chỉ số nợ / Vốn
        debtEquityRatio: equity > 0 ? (totalLiabilities / equity).toFixed(2) : 0,
        
        // ROA - Lợi suất trên tài sản
        roa: totalAssets > 0 ? ((netIncome / totalAssets) * 100).toFixed(2) : 0,
        
        // ROE - Lợi suất trên vốn chủ sở hữu
        roe: equity > 0 ? ((netIncome / equity) * 100).toFixed(2) : 0,
        
        // Tỷ số thanh khoản hiện tại
        currentRatio: currentLiabilities > 0 ? (currentAssets / currentLiabilities).toFixed(2) : 0,
        
        // Lợi nhuận gộp
        grossProfit: revenue > 0 ? (((revenue - operatingCost) / revenue) * 100).toFixed(2) : 0,
        
        // Mức độ sử dụng nợ (Debt Ratio)
        debtRatio: totalAssets > 0 ? ((totalLiabilities / totalAssets) * 100).toFixed(2) : 0,
        
        // Tỷ lệ nợ trên tài sản lưu động
        debtToCurrentAssets: currentAssets > 0 ? (totalLiabilities / currentAssets).toFixed(2) : 0,
        
        // Lợi nhuận ròng trên doanh thu
        netProfitMargin: revenue > 0 ? ((netIncome / revenue) * 100).toFixed(2) : 0,
        
        // Vốn làm việc
        workingCapital: currentAssets - currentLiabilities,
        
        // Chỉ số so sánh
        rawMetrics: {
            totalAssets, totalLiabilities, equity, revenue, operatingCost, 
            netIncome, currentAssets, currentLiabilities
        }
    };
}

// Đánh giá rủi ro
function assessRisks(metrics) {
    const risks = [];

    // Rủi ro nợ cao
    if (metrics.debtRatio > 60) {
        risks.push({
            level: 'high',
            title: '⚠️ Rủi ro nợ cao',
            description: `Tỷ lệ nợ ${metrics.debtRatio}% > 60%. Công ty có quá nhiều nợ so với tài sản.`
        });
    } else if (metrics.debtRatio > 40) {
        risks.push({
            level: 'medium',
            title: '⚠️ Mức nợ trung bình',
            description: `Tỷ lệ nợ ${metrics.debtRatio}% ở mức trung bình. Cần kiểm soát chi phí nợ.`
        });
    }

    // Rủi ro thanh khoản
    if (metrics.currentRatio < 1) {
        risks.push({
            level: 'high',
            title: '🔴 Rủi ro thanh khoản cao',
            description: `Tỷ số thanh khoản ${metrics.currentRatio} < 1. Công ty có thể không thanh toán nợ ngắn hạn.`
        });
    } else if (metrics.currentRatio < 1.5) {
        risks.push({
            level: 'medium',
            title: '🟡 Thanh khoản hạn chế',
            description: `Tỷ số thanh khoản ${metrics.currentRatio}. Khả năng thanh toán hạn chế.`
        });
    }

    // Rủi ro lợi nhuận âm
    if (metrics.rawMetrics.netIncome < 0) {
        risks.push({
            level: 'high',
            title: '🔴 Lợi nhuận âm',
            description: `Công ty đang lỗ. Cần xem xét lại chiến lược kinh doanh.`
        });
    }

    // Rủi ro ROE thấp
    if (metrics.roe >= 0 && metrics.roe < 5) {
        risks.push({
            level: 'medium',
            title: '🟡 ROE thấp',
            description: `Lợi suất vốn chủ sở hữu chỉ ${metrics.roe}%. Vốn không được sử dụng hiệu quả.`
        });
    }

    // Rủi ro vốn làm việc âm
    if (metrics.workingCapital < 0) {
        risks.push({
            level: 'high',
            title: '🔴 Vốn làm việc âm',
            description: `Vốn làm việc âm ${metrics.workingCapital.toLocaleString()}. Công ty có thể gặp khó khăn tài chính ngắn hạn.`
        });
    }

    // Nếu không có rủi ro
    if (risks.length === 0) {
        risks.push({
            level: 'low',
            title: '✅ Tình hình tài chính ổn định',
            description: 'Các chỉ số tài chính chính nằm trong khoảng bình thường. Hãy tiếp tục theo dõi.'
        });
    }

    return risks;
}

// Đưa ra khuyến nghị
function generateRecommendations(metrics, risks) {
    const recommendations = [];

    // Khuyến nghị về nợ
    if (metrics.debtRatio > 50) {
        recommendations.push('💰 Giảm nợ hoặc tăng vốn chủ sở hữu để cải thiện cấu trúc tài chính.');
    }

    // Khuyến nghị về thanh khoản
    if (metrics.currentRatio < 1.5) {
        recommendations.push('💧 Tăng tài sản lưu động hoặc giảm nợ ngắn hạn để cải thiện thanh khoản.');
    }

    // Khuyến nghị về lợi nhuận
    if (metrics.netProfitMargin < 5) {
        recommendations.push('📊 Tăng doanh thu hoặc giảm chi phí để cải thiện biên lợi nhuận.');
    }

    // Khuyến nghị về ROE
    if (metrics.roe < 10 && metrics.roe >= 0) {
        recommendations.push('📈 Tối ưu hóa sử dụng vốn hoặc tăng hiệu quả hoạt động để nâng ROE.');
    }

    // Khuyến nghị về vốn làm việc
    if (metrics.workingCapital < 0) {
        recommendations.push('🔄 Quản lý vốn làm việc tốt hơn - tăng tài sản ngắn hạn hoặc giảm nợ ngắn hạn.');
    }

    // Khuyến nghị tích cực
    if (metrics.debtEquityRatio < 1 && metrics.currentRatio >= 1.5) {
        recommendations.push('✅ Tình hình tài chính tốt. Tiếp tục duy trình chiến lược hiện tại.');
    }

    // Mặc định
    if (recommendations.length === 0) {
        recommendations.push('📋 Theo dõi các chỉ số tài chính hàng quý để phát hiện sớm các vấn đề.');
    }

    return recommendations;
}

// Tính điểm sức khỏe tài chính (0-100)
function calculateHealthScore(metrics, risks) {
    let score = 100;

    // Trừ điểm dựa trên rủi ro
    risks.forEach(risk => {
        if (risk.level === 'high') {
            score -= 20;
        } else if (risk.level === 'medium') {
            score -= 10;
        }
    });

    // Trừ điểm dựa trên các chỉ số
    if (metrics.debtRatio > 70) score -= 15;
    else if (metrics.debtRatio > 60) score -= 10;

    if (metrics.currentRatio < 0.8) score -= 15;
    else if (metrics.currentRatio < 1) score -= 10;

    if (metrics.roe < 0) score -= 25;
    else if (metrics.roe < 5) score -= 10;

    // Cộng điểm dựa trên các chỉ số tốt
    if (metrics.debtRatio < 40) score += 5;
    if (metrics.currentRatio >= 2) score += 5;
    if (metrics.roe > 15) score += 10;

    return Math.max(0, Math.min(100, score)); // Giới hạn từ 0-100
}

// Hiển thị kết quả
function displayResults(metrics) {
    document.getElementById('debtEquityRatio').textContent = metrics.debtEquityRatio;
    document.getElementById('roa').textContent = metrics.roa + '%';
    document.getElementById('roe').textContent = metrics.roe + '%';
    document.getElementById('currentRatio').textContent = metrics.currentRatio;
    document.getElementById('grossProfit').textContent = metrics.grossProfit + '%';
    document.getElementById('debtRatio').textContent = metrics.debtRatio + '%';
    displayMetricChart(metrics);
}

function displayMetricChart(metrics) {
    const chart = document.getElementById('metricsChart');
    if (!chart) return;

    const metricDefinitions = [
        { title: 'Debt / Equity', value: parseFloat(metrics.debtEquityRatio), unit: 'x', max: 3 },
        { title: 'ROA', value: parseFloat(metrics.roa), unit: '%', max: 25 },
        { title: 'ROE', value: parseFloat(metrics.roe), unit: '%', max: 30 },
        { title: 'Current Ratio', value: parseFloat(metrics.currentRatio), unit: 'x', max: 3 },
        { title: 'Gross Profit', value: parseFloat(metrics.grossProfit), unit: '%', max: 100 },
        { title: 'Debt Ratio', value: parseFloat(metrics.debtRatio), unit: '%', max: 100 }
    ];

    chart.innerHTML = '';

    metricDefinitions.forEach(metric => {
        const bar = document.createElement('div');
        bar.className = 'metric-bar';

        const safeValue = Number.isFinite(metric.value) ? metric.value : 0;
        const width = metric.max > 0 ? Math.min(100, Math.max(0, (safeValue / metric.max) * 100)) : 0;

        bar.innerHTML = `
            <div class="metric-bar-header">
                <span>${metric.title}</span>
                <span class="metric-bar-value">${safeValue.toFixed(2)}${metric.unit}</span>
            </div>
            <div class="metric-bar-track">
                <div class="metric-bar-fill" style="width: ${width}%;"></div>
            </div>
        `;

        chart.appendChild(bar);
    });
}

// Hiển thị rủi ro
function displayRisks(risks) {
    const riskAssessment = document.getElementById('riskAssessment');
    riskAssessment.innerHTML = '';

    risks.forEach(risk => {
        const riskItem = document.createElement('div');
        riskItem.className = `risk-item ${risk.level}`;
        riskItem.innerHTML = `
            <strong>${risk.title}</strong>
            <p>${risk.description}</p>
        `;
        riskAssessment.appendChild(riskItem);
    });
}

// Hiển thị khuyến nghị
function displayRecommendations(recommendations) {
    const recommendationsDiv = document.getElementById('recommendations');
    recommendationsDiv.innerHTML = '';

    recommendations.forEach(rec => {
        const recItem = document.createElement('div');
        recItem.className = 'recommendation-item';
        recItem.textContent = rec;
        recommendationsDiv.appendChild(recItem);
    });
}

// Hiển thị điểm sức khỏe tài chính
function displayHealthScore(score) {
    const scoreFill = document.getElementById('scoreBar');
    const scoreText = document.getElementById('scoreText');

    scoreFill.style.width = score + '%';
    
    let status = '';
    if (score >= 80) {
        status = '🟢 Xuất sắc';
    } else if (score >= 60) {
        status = '🟡 Tốt';
    } else if (score >= 40) {
        status = '🟠 Bình thường';
    } else {
        status = '🔴 Yếu';
    }

    scoreText.textContent = `${score}/100 - ${status}`;
}

// Làm mới form
function resetForm() {
    document.getElementById('companySelect').value = '';
    document.getElementById('totalAssets').value = '';
    document.getElementById('totalLiabilities').value = '';
    document.getElementById('equity').value = '';
    document.getElementById('revenue').value = '';
    document.getElementById('operatingCost').value = '';
    document.getElementById('netIncome').value = '';
    document.getElementById('currentAssets').value = '';
    document.getElementById('currentLiabilities').value = '';

    // Làm mới kết quả
    const metrics = {
        debtEquityRatio: '-', roa: '-', roe: '-', currentRatio: '-',
        grossProfit: '-', debtRatio: '-'
    };
    displayResults(metrics);

    document.getElementById('riskAssessment').innerHTML = '';
    document.getElementById('recommendations').innerHTML = '';
    document.getElementById('scoreBar').style.width = '0%';
    document.getElementById('scoreText').textContent = '-';

    const chart = document.getElementById('metricsChart');
    if (chart) {
        chart.innerHTML = '<div class="metric-chart-note">Nhập dữ liệu và nhấn "Phân Tích" để hiện thị biểu đồ.</div>';
    }
}

// ============ TÍNH NĂNG SO SÁNH NHIỀU CÔNG TY ============

// Chuyển giữa các tab
function switchTab(tab) {
    const singleSection = document.querySelector('.input-section');
    const compareSection = document.getElementById('compareSection');
    const tabButtons = document.querySelectorAll('.tab-btn');

    if (tab === 'single') {
        singleSection.style.display = 'block';
        compareSection.style.display = 'none';
        tabButtons[0].classList.add('active');
        tabButtons[1].classList.remove('active');
    } else {
        singleSection.style.display = 'none';
        compareSection.style.display = 'block';
        tabButtons[0].classList.remove('active');
        tabButtons[1].classList.add('active');
        const checkboxList = document.getElementById('companyCheckboxList');
        if (checkboxList && checkboxList.childElementCount === 0) {
            createCheckboxList();
        }
        switchCompareTab('manual');
    }
}

// Chuyển giữa các tab trong phần so sánh
function switchCompareTab(tab) {
    const manualTab = document.getElementById('manualCompareTab');
    const allTab = document.getElementById('allCompareTab');
    const tabButtons = document.querySelectorAll('.compare-tab');

    if (tab === 'manual') {
        manualTab.style.display = 'block';
        allTab.style.display = 'none';
        tabButtons[0].classList.add('active');
        tabButtons[1].classList.remove('active');
    } else {
        manualTab.style.display = 'none';
        allTab.style.display = 'block';
        tabButtons[0].classList.remove('active');
        tabButtons[1].classList.add('active');
    }
}

// Tạo danh sách checkbox cho công ty
function createCheckboxList() {
    const listContainer = document.getElementById('companyCheckboxList');
    listContainer.innerHTML = '';

    allCompaniesData.forEach((company, index) => {
        const label = document.createElement('label');
        label.className = 'checkbox-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = index;
        checkbox.className = 'company-checkbox';
        
        const text = document.createElement('span');
        text.textContent = company.companyName + ' (ID: ' + company.id + ')';
        
        label.appendChild(checkbox);
        label.appendChild(text);
        listContainer.appendChild(label);
    });
}

// Tìm kiếm công ty
function searchCompanies() {
    const searchTerm = document.getElementById('searchCompany').value.toLowerCase();
    const checkboxes = document.querySelectorAll('.checkbox-item');

    checkboxes.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(searchTerm) ? 'flex' : 'none';
    });
}

// So sánh các công ty được chọn
function compareCompanies() {
    const selectedCheckboxes = document.querySelectorAll('.company-checkbox:checked');
    
    if (selectedCheckboxes.length === 0) {
        alert('Vui lòng chọn ít nhất 1 công ty để so sánh!');
        return;
    }

    if (selectedCheckboxes.length > 10) {
        alert('Chỉ có thể so sánh tối đa 10 công ty!');
        return;
    }

    const selectedCompanies = [];
    selectedCheckboxes.forEach(checkbox => {
        selectedCompanies.push({
            index: checkbox.value,
            data: allCompaniesData[checkbox.value]
        });
    });

    // Tính toán chỉ số cho mỗi công ty
    const companyMetrics = selectedCompanies.map(company => {
        const c = company.data;
        const equity = c.totalAssets - c.totalLiabilities;
        
        return {
            index: company.index,
            name: c.companyName,
            metrics: calculateMetrics(
                c.totalAssets,
                c.totalLiabilities,
                equity,
                c.revenue,
                c.operatingExpenses,
                c.netIncome,
                c.totalAssets * 0.4,
                c.totalLiabilities * 0.5
            ),
            health: calculateHealthScore(
                calculateMetrics(c.totalAssets, c.totalLiabilities, equity, c.revenue, 
                    c.operatingExpenses, c.netIncome, c.totalAssets * 0.4, c.totalLiabilities * 0.5),
                assessRisks(calculateMetrics(c.totalAssets, c.totalLiabilities, equity, c.revenue, 
                    c.operatingExpenses, c.netIncome, c.totalAssets * 0.4, c.totalLiabilities * 0.5))
            )
        };
    });

    // Xếp hạng theo điểm sức khỏe
    companyMetrics.sort((a, b) => b.health - a.health);

    // Hiển thị kết quả
    displayComparisonResults(companyMetrics);
}

// Hiển thị kết quả so sánh
function displayComparisonResults(companyMetrics) {
    const resultsDiv = document.getElementById('comparisonResults');
    resultsDiv.innerHTML = '';

    // Bảng so sánh chi tiết
    let tableHTML = `
        <div>
            <h3>📊 Bảng So Sánh Chi Tiết</h3>
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Xếp Hạng</th>
                        <th>Công Ty</th>
                        <th>Debt/Equity</th>
                        <th>ROA (%)</th>
                        <th>ROE (%)</th>
                        <th>Current Ratio</th>
                        <th>Debt Ratio (%)</th>
                        <th>Điểm Sức Khỏe</th>
                    </tr>
                </thead>
                <tbody>
    `;

    companyMetrics.forEach((company, rank) => {
        const m = company.metrics;
        const scoreClass = 
            company.health >= 80 ? 'excellent' : 
            company.health >= 60 ? 'good' : 
            company.health >= 40 ? 'normal' : 'poor';
        
        tableHTML += `
            <tr>
                <td><strong>#${rank + 1}</strong></td>
                <td>${company.name}</td>
                <td>${m.debtEquityRatio}</td>
                <td>${m.roa}%</td>
                <td>${m.roe}%</td>
                <td>${m.currentRatio}</td>
                <td>${m.debtRatio}%</td>
                <td><span class="score-badge ${scoreClass}">${company.health}/100</span></td>
            </tr>
        `;
    });

    tableHTML += `
                </tbody>
            </table>
        </div>
    `;

    resultsDiv.innerHTML = tableHTML;

    // Thẻ xếp hạng chi tiết
    const rankHTML = document.createElement('div');
    rankHTML.innerHTML = '<h3>🏆 Xếp Hạng Chi Tiết</h3>';

    companyMetrics.forEach((company, rank) => {
        const m = company.metrics;
        const scoreClass = 
            company.health >= 80 ? 'excellent' : 
            company.health >= 60 ? 'good' : 
            company.health >= 40 ? 'normal' : 'poor';
        
        const medals = ['🥇', '🥈', '🥉'];
        const medal = rank < 3 ? medals[rank] : `#${rank + 1}`;

        const card = document.createElement('div');
        card.className = 'company-rank';
        card.innerHTML = `
            <div class="rank-badge">${medal}</div>
            <div class="company-info">
                <h3>${company.name}</h3>
                <div class="company-metrics">
                    <div class="metric-item">
                        <strong>Nợ/Vốn</strong>
                        ${m.debtEquityRatio}
                    </div>
                    <div class="metric-item">
                        <strong>ROA</strong>
                        ${m.roa}%
                    </div>
                    <div class="metric-item">
                        <strong>ROE</strong>
                        ${m.roe}%
                    </div>
                    <div class="metric-item">
                        <strong>Thanh Khoản</strong>
                        ${m.currentRatio}
                    </div>
                    <div class="metric-item">
                        <strong>Debt Ratio</strong>
                        ${m.debtRatio}%
                    </div>
                    <div class="metric-item">
                        <strong>Lợi Nhuận Gộp</strong>
                        ${m.grossProfit}%
                    </div>
                </div>
            </div>
            <div class="score-badge ${scoreClass}">
                ${company.health}/100<br>
                ${company.health >= 80 ? '🟢 Xuất sắc' : company.health >= 60 ? '🟡 Tốt' : company.health >= 40 ? '🟠 Bình thường' : '🔴 Yếu'}
            </div>
        `;
        rankHTML.appendChild(card);
    });

    resultsDiv.appendChild(rankHTML);

    // Phân tích xu hướng
    const analysisDiv = document.createElement('div');
    analysisDiv.innerHTML = generateComparisonAnalysis(companyMetrics);
    resultsDiv.appendChild(analysisDiv);
}

// Phân tích xu hướng so sánh
function generateComparisonAnalysis(companyMetrics) {
    let html = '<h3>📈 Phân Tích Xu Hướng</h3><div style="background: white; padding: 20px; border-radius: 10px;">';

    // Công ty tốt nhất
    const best = companyMetrics[0];
    html += `<p>✅ <strong>Công ty tốt nhất:</strong> ${best.name} với điểm ${best.health}/100</p>`;

    // Công ty có ROE cao nhất
    let maxRoe = companyMetrics[0];
    companyMetrics.forEach(c => {
        if (parseFloat(c.metrics.roe) > parseFloat(maxRoe.metrics.roe)) {
            maxRoe = c;
        }
    });
    html += `<p>📊 <strong>ROE cao nhất:</strong> ${maxRoe.name} với ${maxRoe.metrics.roe}%</p>`;

    // Công ty có nợ thấp nhất
    let minDebt = companyMetrics[0];
    companyMetrics.forEach(c => {
        if (parseFloat(c.metrics.debtRatio) < parseFloat(minDebt.metrics.debtRatio)) {
            minDebt = c;
        }
    });
    html += `<p>💰 <strong>Mức nợ thấp nhất:</strong> ${minDebt.name} với ${minDebt.metrics.debtRatio}%</p>`;

    // Công ty có thanh khoản tốt nhất
    let maxLiquidity = companyMetrics[0];
    companyMetrics.forEach(c => {
        if (parseFloat(c.metrics.currentRatio) > parseFloat(maxLiquidity.metrics.currentRatio)) {
            maxLiquidity = c;
        }
    });
    html += `<p>💧 <strong>Thanh khoản tốt nhất:</strong> ${maxLiquidity.name} với tỷ số ${maxLiquidity.metrics.currentRatio}</p>`;

    html += '</div>';
    return html;
}

// Xóa lựa chọn
function clearComparison() {
    document.querySelectorAll('.company-checkbox:checked').forEach(checkbox => {
        checkbox.checked = false;
    });
    document.getElementById('comparisonResults').innerHTML = '';
}

// ============ PHÂN TÍCH TẤT CẢ CÔNG TY ============

// Phân tích tất cả công ty
function analyzeAllCompanies() {
    const resultsDiv = document.getElementById('allCompanyResults');
    resultsDiv.innerHTML = '<div style="text-align: center; padding: 40px;"><h3>⏳ Đang phân tích 4000 công ty...</h3><p>Vui lòng đợi...</p></div>';

    // Chạy phân tích bất đồng bộ
    setTimeout(() => {
        const companyMetrics = [];
        
        allCompaniesData.forEach((company, index) => {
            const c = company;
            const equity = c.totalAssets - c.totalLiabilities;
            
            const metrics = calculateMetrics(
                c.totalAssets,
                c.totalLiabilities,
                equity,
                c.revenue,
                c.operatingExpenses,
                c.netIncome,
                c.totalAssets * 0.4,
                c.totalLiabilities * 0.5
            );

            const health = calculateHealthScore(metrics, assessRisks(metrics));

            companyMetrics.push({
                index,
                name: c.companyName,
                metrics,
                health
            });
        });

        // Xếp hạng theo sức khỏe
        companyMetrics.sort((a, b) => b.health - a.health);

        // Hiển thị kết quả
        displayAllCompaniesResults(companyMetrics);
    }, 100);
}

// Hiển thị kết quả phân tích tất cả công ty
function displayAllCompaniesResults(allMetrics) {
    const resultsDiv = document.getElementById('allCompanyResults');
    resultsDiv.innerHTML = '';

    // 1. Thống kê tổng hợp
    const stats = calculateOverallStats(allMetrics);
    
    let html = `
        <div>
            <h3>📈 Thống Kê Tổng Hợp (${allMetrics.length} công ty)</h3>
            <div class="stats-grid">
                <div class="stat-card">
                    <h4>Công Ty Xuất Sắc</h4>
                    <div class="stat-value">${stats.excellent}</div>
                    <div class="stat-subtitle">(Điểm ≥ 80)</div>
                </div>
                <div class="stat-card">
                    <h4>Công Ty Tốt</h4>
                    <div class="stat-value">${stats.good}</div>
                    <div class="stat-subtitle">(Điểm 60-79)</div>
                </div>
                <div class="stat-card">
                    <h4>Công Ty Bình Thường</h4>
                    <div class="stat-value">${stats.normal}</div>
                    <div class="stat-subtitle">(Điểm 40-59)</div>
                </div>
                <div class="stat-card">
                    <h4>Công Ty Yếu</h4>
                    <div class="stat-value">${stats.poor}</div>
                    <div class="stat-subtitle">(Điểm < 40)</div>
                </div>
                <div class="stat-card">
                    <h4>Điểm Trung Bình</h4>
                    <div class="stat-value">${stats.average.toFixed(1)}</div>
                    <div class="stat-subtitle">/100</div>
                </div>
                <div class="stat-card">
                    <h4>ROE Trung Bình</h4>
                    <div class="stat-value">${stats.avgROE.toFixed(2)}%</div>
                    <div class="stat-subtitle">Lợi suất vốn</div>
                </div>
            </div>
        </div>
    `;

    // 2. Biểu đồ phân bố
    html += `
        <div class="distribution-chart">
            <h3>📊 Phân Bố Các Công Ty</h3>
            <div class="distribution-bar">
                <div class="distribution-label">Xuất Sắc</div>
                <div class="distribution-fill" style="width: ${(stats.excellent / allMetrics.length * 100).toFixed(1)}%">
                    ${stats.excellent}
                </div>
                <div class="distribution-count">${(stats.excellent / allMetrics.length * 100).toFixed(1)}%</div>
            </div>
            <div class="distribution-bar">
                <div class="distribution-label">Tốt</div>
                <div class="distribution-fill" style="width: ${(stats.good / allMetrics.length * 100).toFixed(1)}%">
                    ${stats.good}
                </div>
                <div class="distribution-count">${(stats.good / allMetrics.length * 100).toFixed(1)}%</div>
            </div>
            <div class="distribution-bar">
                <div class="distribution-label">Bình Thường</div>
                <div class="distribution-fill" style="width: ${(stats.normal / allMetrics.length * 100).toFixed(1)}%">
                    ${stats.normal}
                </div>
                <div class="distribution-count">${(stats.normal / allMetrics.length * 100).toFixed(1)}%</div>
            </div>
            <div class="distribution-bar">
                <div class="distribution-label">Yếu</div>
                <div class="distribution-fill" style="width: ${(stats.poor / allMetrics.length * 100).toFixed(1)}%">
                    ${stats.poor}
                </div>
                <div class="distribution-count">${(stats.poor / allMetrics.length * 100).toFixed(1)}%</div>
            </div>
        </div>
    `;

    resultsDiv.innerHTML = html;

    // 3. Top 20 công ty tốt nhất
    let topHtml = '<div><h3>🏆 Top 20 Công Ty Tốt Nhất</h3><div class="rank-list">';
    
    allMetrics.slice(0, 20).forEach((company, index) => {
        const badges = ['🥇', '🥈', '🥉'];
        const badge = index < 3 ? badges[index] : `#${index + 1}`;
        const scoreClass = 
            company.health >= 80 ? '🟢' : 
            company.health >= 60 ? '🟡' : 
            company.health >= 40 ? '🟠' : '🔴';

        topHtml += `
            <div class="rank-list-item">
                <div class="rank-number">${badge}</div>
                <div class="rank-company-name">${company.name}</div>
                <div class="rank-company-metrics">
                    <span>ROE: ${company.metrics.roe}%</span>
                    <span>Nợ/Vốn: ${company.metrics.debtEquityRatio}</span>
                    <span>Thanh Khoản: ${company.metrics.currentRatio}</span>
                </div>
                <div class="rank-score">${scoreClass} ${company.health}/100</div>
            </div>
        `;
    });

    topHtml += '</div></div>';
    resultsDiv.innerHTML += topHtml;

    // 4. Bottom 10 công ty tệ nhất
    let bottomHtml = '<div><h3>⚠️ 10 Công Ty Cần Cải Thiện</h3><div class="rank-list">';
    
    allMetrics.slice(-10).reverse().forEach((company, index) => {
        bottomHtml += `
            <div class="rank-list-item">
                <div class="rank-number">#${allMetrics.length - index}</div>
                <div class="rank-company-name">${company.name}</div>
                <div class="rank-company-metrics">
                    <span>ROE: ${company.metrics.roe}%</span>
                    <span>Nợ/Vốn: ${company.metrics.debtEquityRatio}</span>
                    <span>Thanh Khoản: ${company.metrics.currentRatio}</span>
                </div>
                <div class="rank-score">🔴 ${company.health}/100</div>
            </div>
        `;
    });

    bottomHtml += '</div></div>';
    resultsDiv.innerHTML += bottomHtml;

    // 5. Phân tích chi tiết
    const analysis = generateDetailedAnalysis(allMetrics, stats);
    resultsDiv.innerHTML += analysis;

    const allCompanyList = document.getElementById('allCompanyList');
    if (allCompanyList) {
        allCompanyList.innerHTML = generateAllCompanyList(allMetrics);
        allCompanyList.style.display = 'none';
    }
}

// Chuyển đổi hiển thị danh sách đánh giá tất cả công ty
function toggleAllCompanyList() {
    const listDiv = document.getElementById('allCompanyList');
    if (!listDiv) return;

    if (listDiv.style.display === 'block') {
        listDiv.style.display = 'none';
    } else {
        listDiv.style.display = 'block';
    }
}

// Tạo HTML danh sách đánh giá tất cả công ty
function generateAllCompanyList(allMetrics) {
    let html = '<div><h3>📋 Danh Sách Đánh Giá Tất Cả Công Ty</h3>';
    html += '<table class="comparison-table">';
    html += '<thead><tr><th>#</th><th>Công Ty</th><th>Điểm</th><th>ROE (%)</th><th>Debt/Equity</th><th>Current Ratio</th><th>Debt Ratio (%)</th></tr></thead>';
    html += '<tbody>';

    allMetrics.forEach((company, index) => {
        const m = company.metrics;
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${company.name}</td>
                <td>${company.health}/100</td>
                <td>${m.roe}%</td>
                <td>${m.debtEquityRatio}</td>
                <td>${m.currentRatio}</td>
                <td>${m.debtRatio}%</td>
            </tr>
        `;
    });

    html += '</tbody></table></div>';
    return html;
}

// Tính toán thống kê tổng hợp
function calculateOverallStats(allMetrics) {
    let excellent = 0, good = 0, normal = 0, poor = 0;
    let totalHealth = 0, totalROE = 0;

    allMetrics.forEach(company => {
        totalHealth += company.health;
        totalROE += parseFloat(company.metrics.roe);

        if (company.health >= 80) excellent++;
        else if (company.health >= 60) good++;
        else if (company.health >= 40) normal++;
        else poor++;
    });

    return {
        excellent,
        good,
        normal,
        poor,
        average: totalHealth / allMetrics.length,
        avgROE: totalROE / allMetrics.length
    };
}

// Phân tích chi tiết
function generateDetailedAnalysis(allMetrics, stats) {
    let html = '<div style="background: white; padding: 20px; border-radius: 10px; margin: 20px 0;">';
    html += '<h3>📋 Phân Tích Chi Tiết</h3>';

    // Công ty có ROE cao nhất
    let maxROE = allMetrics[0];
    allMetrics.forEach(c => {
        if (parseFloat(c.metrics.roe) > parseFloat(maxROE.metrics.roe)) {
            maxROE = c;
        }
    });

    // Công ty có nợ thấp nhất
    let minDebt = allMetrics[0];
    allMetrics.forEach(c => {
        if (parseFloat(c.metrics.debtRatio) < parseFloat(minDebt.metrics.debtRatio)) {
            minDebt = c;
        }
    });

    // Công ty có thanh khoản tốt nhất
    let maxLiquidity = allMetrics[0];
    allMetrics.forEach(c => {
        if (parseFloat(c.metrics.currentRatio) > parseFloat(maxLiquidity.metrics.currentRatio)) {
            maxLiquidity = c;
        }
    });

    html += `
        <p>✅ <strong>Tỷ Lệ Thành Công:</strong> ${((stats.excellent + stats.good) / allMetrics.length * 100).toFixed(1)}% công ty có tình hình tài chính tốt (Điểm ≥ 60)</p>
        <p>📊 <strong>ROE Trung Bình:</strong> ${stats.avgROE.toFixed(2)}% - Lợi suất vốn chủ sở hữu bình quân</p>
        <p>🏆 <strong>Công ty ROE Cao Nhất:</strong> ${maxROE.name} với ${maxROE.metrics.roe}%</p>
        <p>💰 <strong>Công ty Nợ Thấp Nhất:</strong> ${minDebt.name} với Debt Ratio ${minDebt.metrics.debtRatio}%</p>
        <p>💧 <strong>Công ty Thanh Khoản Tốt Nhất:</strong> ${maxLiquidity.name} với tỷ số ${maxLiquidity.metrics.currentRatio}</p>
        <p>⚠️ <strong>Cảnh Báo:</strong> ${stats.poor} công ty (${(stats.poor / allMetrics.length * 100).toFixed(1)}%) cần cải thiện tình hình tài chính</p>
    `;

    html += '</div>';
    return html;
}

// Xóa kết quả phân tích tất cả
function clearAllAnalysis() {
    document.getElementById('allCompanyResults').innerHTML = '';
}