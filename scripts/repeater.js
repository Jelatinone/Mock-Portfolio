/*
 Unit 1 Project
 Portfolio: Repeater
 Cody Washington
*/
document.addEventListener('DOMContentLoaded', () => {
  Array.from(document.getElementsByClassName('editor'))
    .forEach(editor => {
      const identity = editor.id.split('-');
      const fileType = identity[1] == 'viewport'? 'viewport': identity[0];
      const fileNames = {
        html: 'index.html',
        css: 'styles.css',
        js: 'scripts.js'
      };
      const fileName = fileNames[fileType] || 'viewport';
      editor.innerHTML = `
        <article class="header prevent-select">
          <script src="scripts/controller.js"></script>
          <p class="title">${fileName}</p>
          <span class="buttons">
            <button class="minimize">
              <svg viewBox="0 0 10.2 1" y="0px" x="0px">
                <rect height="1" width="10.2" y="50%" x="0"></rect>
              </svg>
            </button>
            <button class="maximize">
              <svg viewBox="0 0 10 10">
                <path d="M0,0v10h10V0H0z M9,9H1V1h8V9z"></path>
              </svg>
            </button>
            <button class="close">
              <svg viewBox="0 0 10 10">
                <polygon points="10.2,0.7 9.5,0 5.1,4.4 0.7,0 0,0.7 4.4,5.1 0,9.5 0.7,10.2 5.1,5.8 9.5,10.2 10.2,9.5 5.8,5.1"></polygon>
              </svg>
            </button>
          </span>
        </article>
        <hr/>
        <div class="content">
          <textarea spellcheck="false"></textarea>
        </div>`;
    });
});
