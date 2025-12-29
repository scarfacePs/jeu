let score = JSON.parse(localStorage.getItem('score')) || { victoire : 0 ,
            defaite : 0 , 
            nulle : 0  } ;

             updateScoreElement();

   /* if (!score ){
        score = {
            victoire : 0 ,
            defaite : 0 , 
            nulle : 0 ,
        };
    }*/

        document.querySelector('.js-auto').addEventListener('click',()=>{
             autoplay();
        });

        document.querySelector('.js-oto').addEventListener('click',()=>{
             
                    const buttoElement = document.querySelector('.js-oto');
                    if (buttoElement.innerText === 'jouer automatiquement'){
                        buttoElement.innerHTML = 'stoper' 
                    } else{ 
                        buttoElement.innerHTML = 'jouer automatiquement' ;
                    }
                
        });

        let intervalId;
        let auto = false ;

        function autoplay(){
            if(!auto){
                intervalId = setInterval(()=>{
            const playermove = pickComputermove();
            playgame(playermove);
        }, 2000);
         auto = true ;
    }
         else{
            clearInterval(intervalId);
            auto = false ;
         }
           
        };

        document.querySelector('.js-pierre').addEventListener('click', () =>{
          playgame('pierre') 
         });

          document.querySelector('.js-papier').addEventListener('click', () =>{
          playgame('papier') 
         });

          document.querySelector('.js-ciseaux').addEventListener('click', () =>{
          playgame('ciseaux') 
         });

         document.body.addEventListener('keydown', (event)=>{
            if(event.key ==='r'){
                playgame('pierre');
            }else if (event.key ==='p'){
                playgame('papier');
            }else if (event.key ==='c'){
                playgame('ciseaux');
            }
         })

       function playgame(playermove){
        const computermove = pickComputermove();

              let result = ' ';
                    if (playermove === 'ciseaux') {
                        
                    if (computermove ==='pierre') {
                        result = 'defaite' 
                    
                    } else if ( computermove ==='papier') {
                        result = 'victoire';
                    }
                    else if (computermove ==='ciseaux') {
                        result = 'nulle';
                    }
                    } else if (playermove === 'papier'){

            if (computermove === 'pierre') {
                result = 'victoire' ;
            
             } else if ( computermove==='papier') {
                result = 'nulle' ;
            }
            else if (computermove === 'ciseaux') {
                result = 'defaite';
            }
                    }else if (playermove === 'pierre'){

                         if (computermove ==='pierre'){
                result = 'nulle' 
            
             } else if ( computermove==='papier'){
                result = 'defaite';
            }
            else if (computermove==='ciseaux'){
                result = 'victoire';
            }
                    }


                    if (result === 'victoire'){
                        score.victoire +=1 ;
                    }else if ( result === 'nulle'){
                        score.nulle +=1 ;
                    }else if ( result === 'defaite'){
                        score.defaite +=1 ;
                    }
                    localStorage.setItem('score',JSON.stringify(score));

                    updateScoreElement();

                    document.querySelector('.js-result').innerHTML = result ;

                    document.querySelector('.js-moves').innerHTML =
                     `vous
                <img src="images/${playermove}-emoji.png" class="imgb">       
                <img src="images/${computermove}-emoji.png" class="imgb">
                computer`;

                    
       }

       document.querySelector('.js-rest').addEventListener('click',()=>{
         score.defaite = 0 ;
            score.nulle = 0 ; 
            score.victoire = 0 ; 
            localStorage.removeItem('score');
             updateScoreElement();
       });

       function updateScoreElement(){
         document.querySelector('.js-score')
                        .innerHTML = ` votre score est  victoire : ${score.victoire} , defaite : ${score.defaite} , nulle : ${score.nulle}`;
       }

 function pickComputermove() {
         const randomnumber = Math.random();

             let computermove = '' ;

            if (randomnumber >=0 && randomnumber < 1/3){
               computermove = 'pierre';
            }  else if (randomnumber >= 1/3 && randomnumber< 2/3){
                 computermove = 'papier';
            }else if (randomnumber >= 2/3 && randomnumber <1){
                computermove = 'ciseaux' ;
            }
            return computermove;
    }
