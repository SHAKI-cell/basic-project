 function handleCostKeydown(event){
            if(event.key==='Enter'){
                CalculateTotal();
            }
        }
        function CalculateTotal(){
          const inputElement=document.querySelector('.js-cost-input');
          let cost=Number(inputElement.value);
          if(cost<40){
            cost+=10;
          }
          document.querySelector('.js-total-cost')
            .innerHTML=`Total:$${cost}`;
        }
       function subscribe(){
          const buttonElement=document.querySelector('.js-subscribe-button');
         if(buttonElement.innerHTML=='Subscribe'){
            buttonElement.innerHTML='Subscribed';
            buttonElement.classList.add
            ('is-subscribed');
        } else{
            buttonElement.innerHTML='Subscribe';
            buttonElement.classList.remove('is-subscribed');
       }  
 }
 