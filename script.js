        let dark=document.getElementById('theme-dark')
        let light=document.getElementById('theme-light')
        let body = document.body
       
        let button=document.getElementById('btn')
        let box=document.getElementById('box')
        let ajout=document.getElementById('container')
        let text=document.getElementById('int')
        let ul =document.getElementById('cont')
        let para=document.getElementById('stand')
        let tableau = JSON.parse(localStorage.getItem('tableau')) || [];

  if(tableau.length===0){
      para.style.display='block'
  }
  else{
      para.style.display="none"
       for(let i=0;i<tableau.length;i++){
            afficherTache(tableau[i])
          
            
        }
  }
       
        button.addEventListener('click',function(){
           let valint=text.value
            if( valint !==""){
                para.style.display='none'
                tableau.unshift(valint)
               localStorage.setItem('tableau', JSON.stringify(tableau));

                afficherTache(valint)
                text.value=''

            }
        })
        function afficherTache(texte){
            let li=document.createElement('li')
            let valide=document.createElement('button')
            li.classList.add('li')
            valide.classList.add('delete')
            valide.innerHTML='✅'
            li.innerText=texte+ ""
            ul.appendChild(li)
            li.appendChild(valide)

            valide.addEventListener('click',function(){
                 ul.removeChild(li);
           tableau.splice(texte,1)
            localStorage.setItem("tableau", JSON.stringify(tableau));
            if(tableau.length===0){
                para.style.display='block'
            }
            })
          
        }
// 🔹 Fonction pour appliquer un thème
function appliquerTheme(theme) {
    if (theme === 'dark') {
        body.style.backgroundColor = 'black'
        body.style.color = 'white'
        box.style.backgroundColor = 'black'
        ajout.style.backgroundColor = 'black'
        dark.style.display = 'none'
        light.style.display = 'block'
        
    } else {
        body.style.backgroundColor = 'white'
        body.style.color = 'black'
        box.style.backgroundColor = 'white'
        ajout.style.backgroundColor = 'white'
        dark.style.display = 'block'
        light.style.display = 'none'
    }
    // 🔹 Sauvegarder le choix
    localStorage.setItem('theme', theme)
}

// 🔹 Vérifier le thème enregistré au chargement
let themeSauvegarde = localStorage.getItem('theme')
if (themeSauvegarde) {
    appliquerTheme(themeSauvegarde)
} else {
    appliquerTheme('light') // par défaut
}

// 🔹 Boutons
dark.addEventListener('click', function() {
    appliquerTheme('dark')
})

light.addEventListener('click', function() {
    appliquerTheme('light')
})




