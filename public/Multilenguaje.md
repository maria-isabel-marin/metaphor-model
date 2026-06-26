Para generar la característica de multilenguaje en la main page, se realiza un redireccionamiento desde la pagina de inicio index.html en la carpeta public hacia el archivo html en el idioma configurado en el navegador, por medio del siguiente script:

<script>
  (function () {
    const lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    const savedLang = localStorage.getItem('site_lang');

    if (savedLang === 'es') {
      window.location.replace('/public/es/');
      return;
    }
    if (savedLang === 'en') {
      window.location.replace('/public/en/');
      return;
    }

    if (lang.startsWith('es')) {
      window.location.replace('/public/es/');
    } else {
      window.location.replace('/public/en/');
    }
  })();
</script>

Para que este redireccionamiento funcione se crea una carpeta para cada idioma, en este caso se implementa en: inglés y es: español, pero para extenderla a otros idiomas se crea la carpeta específica del idioma deseado y se modifica el script para que admita este idioma. Si el idioma no se encuentra dentro de los implementado se redirecciona a la página por defecto en este caso inglés.

Se recomienda realizar la traducción de las paginas estáticas con supervisión humana para que la información no pierda el enfoque y la usabilidad.
