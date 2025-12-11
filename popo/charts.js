// File: scripts/charts.js
document.addEventListener('DOMContentLoaded', ()=>{

  // ===== Line Chart: نمو الأرباح الشهرية =====
  const ctxLine = document.getElementById('chart-profits');
  if(ctxLine){
    new Chart(ctxLine, {
      type: 'line',
      data: {
        labels: ['يناير','فبراير','مارس','أبريل','مايو','يونيو'],
        datasets: [
          {
            label:'الأرباح (ج.م)',
            data:[5000,7000,6000,8000,7500,9000],
            borderColor:'#800080',
            backgroundColor:'rgba(128,0,128,0.1)',
            fill:true,
            tension:0.3
          },
          {
            label:'عدد العروض',
            data:[120,150,130,170,160,180],
            borderColor:'#a64ca6',
            backgroundColor:'rgba(166,76,166,0.1)',
            fill:true,
            tension:0.3
          }
        ]
      },
      options:{
        responsive:true,
        plugins:{
          legend:{position:'top'}
        }
      }
    });
  }

  // ===== Pie/Doughnut Chart: أداء المتاجر حسب التصنيف =====
  const ctxPie = document.getElementById('chart-stores');
  if(ctxPie){
    new Chart(ctxPie, {
      type:'doughnut',
      data:{
        labels:['مطاعم','ملابس','كافيه','إكسسوارات'],
        datasets:[{
          data:[40,25,20,15],
          backgroundColor:['#800080','#a64ca6','#c080c0','#e0a0e0']
        }]
      },
      options:{
        responsive:true,
        plugins:{
          legend:{position:'right'}
        }
      }
    });
  }

  // ===== Bar Chart: العمليات حسب المتاجر =====
  const ctxBar = document.getElementById('chart-operations');
  if(ctxBar){
    new Chart(ctxBar, {
      type:'bar',
      data:{
        labels:['مطعم الطعم الأصيل','محل الأناقة','كافيه الهدوء','متجر الفرح'],
        datasets:[{
          label:'عدد العمليات',
          data:[120,80,45,30],
          backgroundColor:'#800080'
        }]
      },
      options:{
        responsive:true,
        plugins:{
          legend:{display:false}
        },
        scales:{
          y:{beginAtZero:true}
        }
      }
    });
  }

});
