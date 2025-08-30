// Enhanced CEO Dashboard Application
// Colorful and Creative Chart Implementation

// ==========================================
// Color Palette Configuration
// ==========================================
const CHART_COLORS = {
    primary: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'],
    gradients: {
        teal: ['#00BCD4', '#26C6DA'],
        orange: ['#FF7043', '#FF8A65'],
        purple: ['#8E24AA', '#AB47BC'],
        green: ['#4CAF50', '#66BB6A'],
        blue: ['#1976D2', '#42A5F5'],
        red: ['#F44336', '#EF5350'],
        pink: ['#E91E63', '#EC407A'],
        lime: ['#CDDC39', '#D4E157']
    },
    departments: {
        Development: '#FF5722',
        Design: '#E91E63',
        Testing: '#9C27B0',
        Product: '#3F51B5'
    }
};

// ==========================================
// Sample Data Generator
// ==========================================
const DataGenerator = {
    weeks: [
        { id: 'week1', label: 'Week 1 (21/04 - 27/04)', start: '2025-04-21', end: '2025-04-27' },
        { id: 'week2', label: 'Week 2 (28/04 - 04/05)', start: '2025-04-28', end: '2025-05-04' },
        { id: 'week3', label: 'Week 3 (05/05 - 11/05)', start: '2025-05-05', end: '2025-05-11' },
        { id: 'week4', label: 'Week 4 (12/05 - 18/05)', start: '2025-05-12', end: '2025-05-18' },
        { id: 'week5', label: 'Week 5 (19/05 - 25/05)', start: '2025-05-19', end: '2025-05-25' },
        { id: 'week6', label: 'Week 6 (26/05 - 01/06)', start: '2025-05-26', end: '2025-06-01' },
        { id: 'week7', label: 'Week 7 (02/06 - 08/06)', start: '2025-06-02', end: '2025-06-08' }
    ],

    generateUserGrowthData() {
        return this.weeks.map((week, index) => ({
            week: week.label,
            trialUsers: 1200 + (index * 150) + Math.random() * 100,
            paidUsers: 300 + (index * 45) + Math.random() * 30,
            conversionRate: 20 + Math.random() * 10
        }));
    },

    generateRevenueData() {
        return this.weeks.map((week, index) => ({
            week: week.label,
            payroll: 37.33 + (index * 2.1),
            crm: 15.73 + (index * 1.2),
            tasks: 0 + (index * 0.5),
            total: 53.06 + (index * 3.8),
            burnRate: 25.5 + (index * 1.1)
        }));
    },

    generateCACData() {
        return this.weeks.map((week, index) => ({
            week: week.label,
            cac: 5500 - (index * 200) + Math.random() * 300,
            target: 5000,
            newUsers: 45 + (index * 5) + Math.random() * 10
        }));
    },

    generateFunnelData() {
        const base = 10000;
        return [{
            stage: 'Website Visitors',
            value: base,
            color: '#2196F3'
        }, {
            stage: 'Leads Generated',
            value: Math.floor(base * 0.12),
            color: '#4CAF50'
        }, {
            stage: 'Trial Signups',
            value: Math.floor(base * 0.08),
            color: '#FF9800'
        }, {
            stage: 'Paid Conversions',
            value: Math.floor(base * 0.025),
            color: '#F44336'
        }];
    },

    generateROIData() {
        return [{
            source: 'Payroll System',
            revenue: 37.33,
            roi: 285,
            color: '#E91E63'
        }, {
            source: 'CRM Platform',
            revenue: 15.73,
            roi: 220,
            color: '#9C27B0'
        }, {
            source: 'Task Management',
            revenue: 5.2,
            roi: 180,
            color: '#673AB7'
        }];
    },

    generateOutreachData() {
        return this.weeks.map((week, index) => ({
            week: week.label,
            coldEmails: 450 + (index * 30) + Math.random() * 50,
            leadsGenerated: 25 + (index * 3) + Math.random() * 8,
            efficiency: ((25 + (index * 3)) / (450 + (index * 30))) * 100
        }));
    },

    generateDepartmentData() {
        return this.weeks.map((week, index) => ({
            week: week.label,
            Development: 297 + (index * 45) + Math.random() * 50,
            Design: 185 + (index * 25) + Math.random() * 30,
            Testing: 142 + (index * 20) + Math.random() * 25,
            Product: 98 + (index * 15) + Math.random() * 20
        }));
    },

    generateProductivityData() {
        return [{
            department: 'Development',
            tasksCompleted: 85,
            quality: 92,
            efficiency: 88,
            innovation: 90,
            collaboration: 87
        }, {
            department: 'Design',
            tasksCompleted: 78,
            quality: 95,
            efficiency: 82,
            innovation: 94,
            collaboration: 89
        }, {
            department: 'Testing',
            tasksCompleted: 92,
            quality: 96,
            efficiency: 89,
            innovation: 75,
            collaboration: 85
        }, {
            department: 'Product',
            tasksCompleted: 80,
            quality: 88,
            efficiency: 85,
            innovation: 92,
            collaboration: 91
        }];
    },

    generateHRPipelineData() {
        return [{
            stage: 'Applied',
            value: 450,
            color: '#2196F3'
        }, {
            stage: 'Screened',
            value: 180,
            color: '#4CAF50'
        }, {
            stage: 'HR Round',
            value: 85,
            color: '#FF9800'
        }, {
            stage: 'Management',
            value: 35,
            color: '#FF5722'
        }, {
            stage: 'Founders',
            value: 18,
            color: '#9C27B0'
        }, {
            stage: 'Hired',
            value: 12,
            color: '#F44336'
        }];
    },

    generateEngagementData() {
        return [{
            metric: 'Churn Rate',
            value: 2.3,
            target: 5,
            color: '#4CAF50',
            status: 'good'
        }, {
            metric: 'Activity Rate',
            value: 87.5,
            target: 80,
            color: '#4CAF50',
            status: 'good'
        }, {
            metric: 'Retention Rate',
            value: 94.2,
            target: 90,
            color: '#4CAF50',
            status: 'good'
        }, {
            metric: 'Login Frequency',
            value: 6.4,
            target: 5,
            color: '#4CAF50',
            status: 'good'
        }];
    },

    generateHeatmapData() {
        const systems = ['CRM', 'Payroll', 'Tasks'];
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const data = [];
        
        systems.forEach((system, sIndex) => {
            days.forEach((day, dIndex) => {
                data.push({
                    system,
                    day,
                    activity: Math.floor(Math.random() * 100) + 20,
                    x: dIndex,
                    y: sIndex
                });
            });
        });
        
        return data;
    }
};

// ==========================================
// Chart Manager
// ==========================================
const ChartManager = {
    charts: {},
    currentWeek: 'all',

    init() {
        // Wait for DOM to be fully loaded
        setTimeout(() => {
            this.createAllCharts();
            this.setupEventListeners();
            this.updateKPIs();
        }, 100);
    },

    setupEventListeners() {
        const weekSelect = document.getElementById('weekSelect');
        if (weekSelect) {
            // Remove any existing listeners
            weekSelect.removeEventListener('change', this.handleWeekChange);
            
            // Add event listener with proper binding
            weekSelect.addEventListener('change', (e) => {
                this.currentWeek = e.target.value;
                console.log('Week changed to:', this.currentWeek);
                this.showLoading();
                
                // Add delay to show loading effect
                setTimeout(() => {
                    this.updateAllCharts();
                    this.updateKPIs();
                    this.hideLoading();
                }, 500);
            });
        }

        // Export buttons
        document.querySelectorAll('.export-chart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const chartId = e.target.getAttribute('data-chart');
                console.log('Exporting chart:', chartId);
                this.exportChart(chartId);
            });
        });

        const exportAllBtn = document.getElementById('exportAllBtn');
        if (exportAllBtn) {
            exportAllBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Exporting all charts');
                this.exportAllCharts();
            });
        }
    },

    showLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = 'flex';
        }
    },

    hideLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = 'none';
        }
    },

    createAllCharts() {
        this.createUserGrowthChart();
        this.createRevenueChart();
        this.createCACChart();
        this.createFunnelChart();
        this.createROIChart();
        this.createOutreachChart();
        this.createDepartmentChart();
        this.createProductivityChart();
        this.createHRPipelineChart();
        this.createEngagementChart();
        this.createHeatmapChart();
    },

    updateAllCharts() {
        this.createAllCharts();
    },

    createUserGrowthChart() {
        const ctx = document.getElementById('userGrowthChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateUserGrowthData();
        const filteredData = this.filterDataByWeek(data);

        if (this.charts.userGrowthChart) {
            this.charts.userGrowthChart.destroy();
        }

        this.charts.userGrowthChart = new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: filteredData.map(d => d.week),
                datasets: [{
                    label: 'Trial Users',
                    data: filteredData.map(d => d.trialUsers),
                    borderColor: CHART_COLORS.gradients.teal[0],
                    backgroundColor: CHART_COLORS.gradients.teal[0] + '20',
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Paid Users',
                    data: filteredData.map(d => d.paidUsers),
                    borderColor: CHART_COLORS.gradients.orange[0],
                    backgroundColor: CHART_COLORS.gradients.orange[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Users'
                        }
                    }
                }
            })
        });
    },

    createRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateRevenueData();
        const filteredData = this.filterDataByWeek(data);

        if (this.charts.revenueChart) {
            this.charts.revenueChart.destroy();
        }

        this.charts.revenueChart = new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: filteredData.map(d => d.week),
                datasets: [{
                    label: 'Total Revenue (₹L)',
                    data: filteredData.map(d => d.total),
                    borderColor: CHART_COLORS.gradients.purple[0],
                    backgroundColor: CHART_COLORS.gradients.purple[0] + '40',
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Burn Rate (₹L)',
                    data: filteredData.map(d => d.burnRate),
                    borderColor: CHART_COLORS.gradients.red[0],
                    backgroundColor: 'transparent',
                    borderDash: [5, 5],
                    fill: false
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Amount (₹ Lakhs)'
                        }
                    }
                }
            })
        });
    },

    createCACChart() {
        const ctx = document.getElementById('cacChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateCACData();
        const filteredData = this.filterDataByWeek(data);

        if (this.charts.cacChart) {
            this.charts.cacChart.destroy();
        }

        this.charts.cacChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: filteredData.map(d => d.week),
                datasets: [{
                    label: 'CAC (₹)',
                    data: filteredData.map(d => d.cac),
                    backgroundColor: CHART_COLORS.gradients.green[0] + '80',
                    borderColor: CHART_COLORS.gradients.green[1],
                    borderWidth: 2
                }, {
                    label: 'Target (₹5,000)',
                    data: filteredData.map(() => 5000),
                    type: 'line',
                    borderColor: CHART_COLORS.gradients.red[0],
                    backgroundColor: 'transparent',
                    borderDash: [10, 5],
                    pointRadius: 0
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'CAC (₹)'
                        }
                    }
                }
            })
        });
    },

    createFunnelChart() {
        const ctx = document.getElementById('funnelChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateFunnelData();

        if (this.charts.funnelChart) {
            this.charts.funnelChart.destroy();
        }

        this.charts.funnelChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: data.map(d => d.stage),
                datasets: [{
                    label: 'Count',
                    data: data.map(d => d.value),
                    backgroundColor: data.map(d => d.color + '80'),
                    borderColor: data.map(d => d.color),
                    borderWidth: 2
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                indexAxis: 'y',
                scales: {
                    x: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Users'
                        }
                    }
                }
            })
        });
    },

    createROIChart() {
        const ctx = document.getElementById('roiChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateROIData();

        if (this.charts.roiChart) {
            this.charts.roiChart.destroy();
        }

        this.charts.roiChart = new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: data.map(d => d.source),
                datasets: [{
                    data: data.map(d => d.revenue),
                    backgroundColor: data.map(d => d.color + '80'),
                    borderColor: data.map(d => d.color),
                    borderWidth: 2,
                    hoverOffset: 10
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const item = data[context.dataIndex];
                                return `${item.source}: ₹${item.revenue}L (${item.roi}% ROI)`;
                            }
                        }
                    }
                }
            })
        });
    },

    createOutreachChart() {
        const ctx = document.getElementById('outreachChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateOutreachData();
        const filteredData = this.filterDataByWeek(data);

        if (this.charts.outreachChart) {
            this.charts.outreachChart.destroy();
        }

        this.charts.outreachChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: filteredData.map(d => d.week),
                datasets: [{
                    label: 'Cold Emails',
                    data: filteredData.map(d => d.coldEmails),
                    backgroundColor: CHART_COLORS.gradients.teal[0] + '80',
                    borderColor: CHART_COLORS.gradients.teal[1],
                    borderWidth: 2,
                    yAxisID: 'y'
                }, {
                    label: 'Leads Generated',
                    data: filteredData.map(d => d.leadsGenerated),
                    backgroundColor: CHART_COLORS.gradients.lime[0] + '80',
                    borderColor: CHART_COLORS.gradients.lime[1],
                    borderWidth: 2,
                    yAxisID: 'y1'
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Emails Sent'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Leads Generated'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                }
            })
        });
    },

    createDepartmentChart() {
        const ctx = document.getElementById('departmentChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateDepartmentData();
        const filteredData = this.filterDataByWeek(data);
        const departments = ['Development', 'Design', 'Testing', 'Product'];

        if (this.charts.departmentChart) {
            this.charts.departmentChart.destroy();
        }

        this.charts.departmentChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: filteredData.map(d => d.week),
                datasets: departments.map(dept => ({
                    label: dept,
                    data: filteredData.map(d => d[dept]),
                    backgroundColor: CHART_COLORS.departments[dept] + '80',
                    borderColor: CHART_COLORS.departments[dept],
                    borderWidth: 2
                }))
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    x: {
                        stacked: true,
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Tasks Completed'
                        }
                    }
                }
            })
        });
    },

    createProductivityChart() {
        const ctx = document.getElementById('productivityChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateProductivityData();

        if (this.charts.productivityChart) {
            this.charts.productivityChart.destroy();
        }

        this.charts.productivityChart = new Chart(ctx.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['Tasks Completed', 'Quality', 'Efficiency', 'Innovation', 'Collaboration'],
                datasets: data.map((dept, index) => ({
                    label: dept.department,
                    data: [dept.tasksCompleted, dept.quality, dept.efficiency, dept.innovation, dept.collaboration],
                    borderColor: CHART_COLORS.departments[dept.department],
                    backgroundColor: CHART_COLORS.departments[dept.department] + '30',
                    borderWidth: 3,
                    pointBackgroundColor: CHART_COLORS.departments[dept.department],
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }))
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        }
                    }
                }
            })
        });
    },

    createHRPipelineChart() {
        const ctx = document.getElementById('hrPipelineChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateHRPipelineData();

        if (this.charts.hrPipelineChart) {
            this.charts.hrPipelineChart.destroy();
        }

        this.charts.hrPipelineChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: data.map(d => d.stage),
                datasets: [{
                    label: 'Candidates',
                    data: data.map(d => d.value),
                    backgroundColor: data.map(d => d.color + '80'),
                    borderColor: data.map(d => d.color),
                    borderWidth: 2
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Candidates'
                        }
                    }
                }
            })
        });
    },

    createEngagementChart() {
        const ctx = document.getElementById('engagementChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateEngagementData();

        if (this.charts.engagementChart) {
            this.charts.engagementChart.destroy();
        }

        this.charts.engagementChart = new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: data.map(d => d.metric),
                datasets: [{
                    data: data.map(d => d.value),
                    backgroundColor: data.map(d => d.color + '80'),
                    borderColor: data.map(d => d.color),
                    borderWidth: 2,
                    hoverOffset: 8
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const item = data[context.dataIndex];
                                return `${item.metric}: ${item.value}% (Target: ${item.target}%)`;
                            }
                        }
                    }
                }
            })
        });
    },

    createHeatmapChart() {
        const ctx = document.getElementById('heatmapChart');
        if (!ctx) return;
        
        const data = DataGenerator.generateHeatmapData();

        if (this.charts.heatmapChart) {
            this.charts.heatmapChart.destroy();
        }

        // Create a scatter chart to simulate heatmap
        this.charts.heatmapChart = new Chart(ctx.getContext('2d'), {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'System Usage',
                    data: data.map(d => ({
                        x: d.x,
                        y: d.y,
                        activity: d.activity
                    })),
                    backgroundColor: data.map(d => {
                        const intensity = d.activity / 100;
                        return `rgba(31, 184, 205, ${intensity})`;
                    }),
                    borderColor: '#1FB8CD',
                    pointRadius: 20,
                    pointHoverRadius: 25
                }]
            },
            options: this.getBaseChartOptions({
                responsive: true,
                scales: {
                    x: {
                        type: 'linear',
                        position: 'bottom',
                        min: -0.5,
                        max: 6.5,
                        ticks: {
                            stepSize: 1,
                            callback: function(value) {
                                const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                                return days[value] || '';
                            }
                        },
                        title: {
                            display: true,
                            text: 'Day of Week'
                        }
                    },
                    y: {
                        type: 'linear',
                        min: -0.5,
                        max: 2.5,
                        ticks: {
                            stepSize: 1,
                            callback: function(value) {
                                const systems = ['CRM', 'Payroll', 'Tasks'];
                                return systems[value] || '';
                            }
                        },
                        title: {
                            display: true,
                            text: 'System'
                        }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const point = context.raw;
                                const systems = ['CRM', 'Payroll', 'Tasks'];
                                const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                                return `${systems[point.y]} on ${days[point.x]}: ${Math.round(point.activity)}% usage`;
                            }
                        }
                    }
                }
            })
        });
    },

    updateKPIs() {
        // Simulate KPI updates based on current week
        const baseValues = {
            totalUsers: 2847,
            weeklyRevenue: 53.06,
            cacValue: 4250,
            conversionRate: 23.4,
            taskCompletion: 1847,
            marketRoi: 287
        };

        // Add some variation based on selected week
        const weekMultiplier = this.currentWeek === 'all' ? 1 : (parseInt(this.currentWeek.slice(-1)) / 7);
        
        document.getElementById('totalUsers').textContent = Math.floor(baseValues.totalUsers * (1 + weekMultiplier * 0.1)).toLocaleString();
        document.getElementById('weeklyRevenue').textContent = `₹${(baseValues.weeklyRevenue * (1 + weekMultiplier * 0.05)).toFixed(2)}L`;
        document.getElementById('cacValue').textContent = `₹${Math.floor(baseValues.cacValue * (1 - weekMultiplier * 0.02)).toLocaleString()}`;
        document.getElementById('conversionRate').textContent = `${(baseValues.conversionRate * (1 + weekMultiplier * 0.03)).toFixed(1)}%`;
        document.getElementById('taskCompletion').textContent = Math.floor(baseValues.taskCompletion * (1 + weekMultiplier * 0.15)).toLocaleString();
        document.getElementById('marketRoi').textContent = `${Math.floor(baseValues.marketRoi * (1 + weekMultiplier * 0.08))}%`;
    },

    filterDataByWeek(data) {
        if (this.currentWeek === 'all') {
            return data;
        }
        
        const weekIndex = parseInt(this.currentWeek.slice(-1)) - 1;
        return weekIndex >= 0 && weekIndex < data.length ? [data[weekIndex]] : data;
    },

    getBaseChartOptions(customOptions = {}) {
        const baseOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12,
                            weight: '500'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#1FB8CD',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: true
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeInOutCubic'
            }
        };

        return this.deepMerge(baseOptions, customOptions);
    },

    deepMerge(target, source) {
        const output = Object.assign({}, target);
        if (this.isObject(target) && this.isObject(source)) {
            Object.keys(source).forEach(key => {
                if (this.isObject(source[key])) {
                    if (!(key in target))
                        Object.assign(output, { [key]: source[key] });
                    else
                        output[key] = this.deepMerge(target[key], source[key]);
                } else {
                    Object.assign(output, { [key]: source[key] });
                }
            });
        }
        return output;
    },

    isObject(item) {
        return item && typeof item === 'object' && !Array.isArray(item);
    },

    exportChart(chartId) {
        const chart = this.charts[chartId];
        if (!chart) {
            console.log('Chart not found:', chartId);
            return;
        }

        try {
            const url = chart.toBase64Image();
            const link = document.createElement('a');
            link.download = `${chartId}_${new Date().toISOString().split('T')[0]}.png`;
            link.href = url;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            console.log('Chart exported:', chartId);
        } catch (error) {
            console.error('Export failed:', error);
        }
    },

    exportAllCharts() {
        this.showLoading();
        
        setTimeout(() => {
            let exportCount = 0;
            Object.keys(this.charts).forEach((chartId, index) => {
                setTimeout(() => {
                    this.exportChart(chartId);
                    exportCount++;
                    if (exportCount === Object.keys(this.charts).length) {
                        this.hideLoading();
                    }
                }, index * 200); // Stagger exports
            });
        }, 500);
    }
};

// ==========================================
// Application Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Enhanced CEO Dashboard initializing...');
    
    // Initialize chart manager
    ChartManager.init();
    
    // Update last updated time
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = new Date().toLocaleString('en-IN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Kolkata'
        }) + ' IST';
    }
    
    console.log('Enhanced CEO Dashboard ready!');
});

// Handle window resize
window.addEventListener('resize', function() {
    setTimeout(() => {
        Object.values(ChartManager.charts).forEach(chart => {
            if (chart && typeof chart.resize === 'function') {
                chart.resize();
            }
        });
    }, 100);
});

// Export for global access
window.DashboardApp = {
    ChartManager,
    DataGenerator,
    CHART_COLORS
};