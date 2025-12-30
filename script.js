const buttonCategory = document.querySelectorAll('.item');
const search = document.querySelector('#search'); 
const list_items = document.querySelector('#emoji-list');

const displayEmoji =(item) => {
    list_items.innerHTML='';
item.forEach((emojis) =>{                                  //item => callback function
    const div = document.createElement('div');
    div.classList.add('emoji-container');
    const span = document.createElement('span') ;              
        span.classList.add('emoji');
        span.innerHTML = emojis.emoji;                       //adding html elements,emoji is the element name of the main.js for all the emojees
        div.appendChild(span);                               //adding our elements inside the span 
        list_items.appendChild(div);

});

} 

const filterEmoji= (value) =>{
    let filterdata;

    if (value.toLowerCase() === 'all'){
        filterdata =emojiList;
    }
    else{
        filterdata=emojiList.filter((emoji) => {
            if (emoji.description.toLowerCase().includes(value.toLowerCase())){
                return true;
            }
            if(emoji.aliases.some(alias =>alias.toLowerCase().includes(value.toLowerCase()))){
                return true;
            }
             if(emoji.tags.some(tags =>tags.toLowerCase().includes(value.toLowerCase()))){
                return true;
            }
            return false;
});
displayEmoji(filterdata);
}

}

buttonCategory.forEach(button => {
    button.addEventListener('click', () => {
        const category=button .innerText.toLowerCase();
        filterEmoji(category);
    })
})

search.addEventListener('input', (e) => {
    const value = e.target.value.toLowerCase();
    filterEmoji(value);
});

displayEmoji(emojiList);








