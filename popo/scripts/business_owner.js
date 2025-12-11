// File: scripts/business_owner.js
(function(){
    // ===== KPIs =====
    const kpiData = [
        {title:'إجمالي العروض', value:'2,000', meta:'+12 خلال 7 أيام'},
        {title:'إجمالي المتاجر', value:'350', meta:'5 بانتظار الموافقة'},
        {title:'العمولات المكتسبة', value:'150,000 ج.م', meta:'+5% هذا الشهر'},
        {title:'عمليات الاستخدام', value:'5,800', meta:'-2% هذا الأسبوع'}
    ];

    const kpiElements = document.querySelectorAll('.kpi');
    kpiElements.forEach((el, i)=>{
        if(kpiData[i]){
            el.querySelector('.kpi-title').textContent = kpiData[i].title;
            el.querySelector('.kpi-value').textContent = kpiData[i].value;
            el.querySelector('.kpi-meta').textContent = kpiData[i].meta;
        }
    });

    // ===== المتاجر =====
    const stores = [
        {name:'مطعم الطعم الأصيل',owner:'أحمد علي',category:'مطاعم',city:'القاهرة',orders:120,total:8500},
        {name:'محل الأناقة',owner:'منة سمير',category:'ملابس',city:'الإسكندرية',orders:45,total:5400},
        {name:'كافيه الهدوء',owner:'سمر أحمد',category:'كافيه',city:'الجيزة',orders:32,total:3100}
    ];
    const tbodyStores = document.getElementById('stores-tbody');
    if(tbodyStores){
        tbodyStores.innerHTML = stores.map(s=>`
            <tr>
                <td>${s.name}</td>
                <td>${s.owner}</td>
                <td>${s.category}</td>
                <td>${s.city}</td>
                <td>${s.orders}</td>
                <td>${s.total} ج.م</td>
                <td>
                    <button class='btn small'>عرض</button>
                </td>
            </tr>`).join('');
    }

    // ===== العروض =====
    const offers = [
        {image:'(صورة)', title:'خصم 50% على الأحذية الجلدية', store:'محل الأناقة', date:'2025/12/10', status:'قيد المراجعة'},
        {image:'(صورة)', title:'قهوة 2+1', store:'كافيه الهدوء', date:'2025/12/05', status:'قيد المراجعة'}
    ];
    const tbodyOffers = document.getElementById('offers-tbody');
    if(tbodyOffers){
        tbodyOffers.innerHTML = offers.map(o=>`
            <tr>
                <td>${o.image}</td>
                <td>${o.title}</td>
                <td>${o.store}</td>
                <td>${o.date}</td>
                <td>${o.status}</td>
                <td>
                    <button class='btn accept'>نشر</button>
                    <button class='btn reject'>رفض</button>
                </td>
            </tr>
        `).join('');
    }

    // ===== المالية =====
    const finance = [
        {date:'2025/12/10', store:'مطعم الطعم الأصيل', offerValue:500, commissionPercent:10, commissionValue:50, transferStatus:'مدفوع'},
        {date:'2025/12/11', store:'محل الأناقة', offerValue:300, commissionPercent:10, commissionValue:30, transferStatus:'معلق'}
    ];
    const tbodyFinance = document.getElementById('finance-tbody');
    if(tbodyFinance){
        tbodyFinance.innerHTML = finance.map(f=>`
            <tr>
                <td>${f.date}</td>
                <td>${f.store}</td>
                <td>${f.offerValue} ج.م</td>
                <td>${f.commissionPercent}%</td>
                <td>${f.commissionValue} ج.م</td>
                <td>${f.transferStatus}</td>
            </tr>
        `).join('');
    }

    // ===== طلبات التسجيل / المراجعة =====
    const moderation = [
        {name:'متجر السكر للحلويات',owner:'محمد',date:'2025/11/20',city:'بني سويف'},
        {name:'متجر الفرح',owner:'منى',date:'2025/11/22',city:'الجيزة'}
    ];
    const tbodyModeration = document.getElementById('moderation-tbody');
    if(tbodyModeration){
        tbodyModeration.innerHTML = moderation.map(m=>`
            <tr>
                <td>${m.name}</td>
                <td>${m.owner}</td>
                <td>${m.date}</td>
                <td>${m.city}</td>
                <td>
                    <button class='btn accept'>قبول</button>
                    <button class='btn reject'>رفض</button>
                </td>
            </tr>
        `).join('');
    }

})();
