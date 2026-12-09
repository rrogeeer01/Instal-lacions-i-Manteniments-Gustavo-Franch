(() => {
  'use strict';

  const WHATSAPP_NUMBER = '34600413939';

  const translations = {
    ca: {
      skip_link: 'Saltar al contingut principal',
      topbar_area: "Servei a totes les Terres de l'Ebre",
      brand_sub: 'Instal·lacions · Deltebre',
      nav_services: 'Serveis',
      nav_quote: 'Pressupost',
      nav_opinions: 'Opinions',
      nav_zones: 'Zones',
      nav_contact: 'Contacte',
      nav_reviews: 'Deixa una ressenya',
      nav_cta: 'Demanar pressupost',
      nav_faq: 'Preguntes freqüents',
      mobile_call: 'Trucar ara: 600 41 39 39',
      mobile_whatsapp: 'Obrir WhatsApp',

      hero_eyebrow: 'Instal·lacions i manteniments integrals',
      hero_title: "Instal·lacions d'aerotèrmia, climatització, electricitat i fontaneria a Deltebre",
      hero_subtitle:
        "Solucions completes per a llars, segones residències i negocis de les Terres de l'Ebre: plaques solars fotovoltaiques, aire condicionat, quadres elèctrics, termos, gas i reparacions urgents.",
      hero_cta_primary: 'Configurar pressupost',
      hero_cta_call: 'Trucar: 600 41 39 39',
      trust_1_title: 'Aerotèrmia i solar',
      trust_1_desc: 'Màxim estalvi energètic',
      trust_2_title: 'Atenció directa',
      trust_2_desc: 'Tracte personal al 600 41 39 39',
      trust_3_title: 'Servei integral',
      trust_3_desc: 'Llum, aigua, clima i gas',
      trust_4_title: "Terres de l'Ebre",
      trust_4_desc: 'Deltebre, Amposta i Tortosa',
      hero_card_title: 'Instal·lacions eficients i segures',
      hero_card_meta: 'Autoconsum fotovoltaic, aerotèrmia, climatització i manteniment integral',

      services_kicker: "Àrees d'especialització",
      services_title: 'Un sol tècnic de confiança per a totes les instal·lacions',
      services_intro:
        "Des d'una avaria urgent d'aigua o llum fins a la climatització completa o la instal·lació solar d'un habitatge o comerç al Delta i voltants.",

      srv_1_title: 'Climatització i Aerotèrmia',
      srv_1_desc:
        "Instal·lació i manteniment d'equips d'aire condicionat inverter, bombes de calor d'aerotèrmia per a calefacció i aigua calenta sanitària, i solucions de calefacció eficient.",
      srv_1_t1: 'Aire condicionat split/conductes',
      srv_1_t2: 'Aerotèrmia',
      srv_1_t3: 'Càrrega i posada a punt',

      srv_2_title: 'Energia Fotovoltaica i Autoconsum',
      srv_2_desc:
        'Muntatge de plaques solars fotovoltaiques per a vivendes i petits negocis, inversors híbrids, monitoratge de consum i optimització de la factura elèctrica.',
      srv_2_t1: 'Plaques solars',
      srv_2_t2: 'Inversors i bateries',
      srv_2_t3: 'Estalvi en factura',

      srv_3_title: 'Electricitat i Manteniment',
      srv_3_desc:
        "Quadres elèctrics, proteccions diferencials, renovació de cablejat, il·luminació LED interior i exterior, resolució d'avaries i manteniment de locals.",
      srv_3_t1: 'Quadres i proteccions',
      srv_3_t2: 'Il·luminació LED',
      srv_3_t3: "Detecció d'avaries",

      srv_4_title: 'Fontaneria, Termos i Gas',
      srv_4_desc:
        "Instal·lació i substitució de termos elèctrics, cuines de gas butà o natural, aixeteria, piques, reparació de fuites d'aigua i reforma de punts d'aigua.",
      srv_4_t1: 'Termos elèctrics',
      srv_4_t2: 'Cuines de gas butà',
      srv_4_t3: 'Reparació de fuites',

      quote_kicker: 'Pressupost ràpid per WhatsApp',
      quote_title: "Indica'ns què necessites en 30 segons",
      quote_intro:
        "Tria l'especialitat, el tipus d'immoble i el teu municipi. Prepararem el missatge detallat perquè l'enviïs directament al WhatsApp de Gustavo Franch.",
      cfg_step_1: '1. Quin servei necessites?',
      cfg_srv_1: 'Climatització / Aerotèrmia',
      cfg_srv_2: 'Plaques solars fotovoltaiques',
      cfg_srv_3: 'Electricitat',
      cfg_srv_4: 'Fontaneria / Termo / Gas',
      cfg_step_2: "2. Tipus d'immoble",
      cfg_prop_1: 'Habitatge habitual',
      cfg_prop_2: 'Segona residència',
      cfg_prop_3: 'Comerç / Restauració',
      cfg_prop_4: 'Nau / Finca',
      cfg_step_3: "3. Tipus d'actuació",
      cfg_scale_1: 'Nova instal·lació',
      cfg_scale_2: "Substitució d'equip",
      cfg_scale_3: 'Reparació / Avaria',
      cfg_step_4: '4. Municipi',
      cfg_town_other: "Altres municipis (Terres de l'Ebre)",
      sum_tag: "FITXA D'AVÍS / PRESSUPOST",
      sum_badge: 'Sense compromís',
      sum_title: 'Resum de la teva consulta',
      sum_lbl_service: 'Servei',
      sum_lbl_property: 'Immoble',
      sum_lbl_scale: 'Actuació',
      sum_lbl_town: 'Municipi',
      sum_note: 'Atenció directa al 600 41 39 39. Pots adjuntar fotos de la instal·lació per WhatsApp.',
      sum_btn_wa: 'Enviar consulta per WhatsApp',
      sum_btn_form: 'Omplir el formulari amb aquestes dades',

      grev_heading: 'Què opinen els nostres clients',
      grev_rating_label: 'MOLT BO',
      grev_based_prefix: 'Basat en',
      grev_count: '6 ressenyes',
      grev_leave_btn: 'Deixa una ressenya',
      grev_date_1: 'fa 2 anys',
      grev_date_2: 'fa 2 anys',
      grev_date_3: 'fa 1 any',
      grev_read_more: 'Llegir més',
      grev_read_less: 'Llegir menys',
      grev_text_3: 'Molt bon professional.',

      proc_kicker: 'Com treballem',
      proc_title: 'Eficiència, seguretat i feina ben feta',
      proc_intro: 'Tracte directe sense intermediaris. Des de la primera revisió fins al manteniment de la instal·lació.',
      proc_1_title: 'Diagnòstic i assessorament',
      proc_1_desc: "Valorem l'espai, la potència necessària o l'avaria existent per recomanar-te la solució més rendible.",
      proc_2_title: 'Pressupost transparent',
      proc_2_desc: "Et detallem materials, equips de primeres marques i mà d'obra perquè tinguis el cost clar des del primer moment.",
      proc_3_title: 'Instal·lació segura i neta',
      proc_3_desc: "Muntatge curós complint normativa elèctrica, tèrmica i de gas, deixant l'espai endreçat en acabar.",
      proc_4_title: 'Posada en marxa i suport',
      proc_4_desc: "Comprovem el rendiment de l'equip, t'expliquem el funcionament i quedem disponibles per a qualsevol manteniment.",

      zones_kicker: 'Cobertura territorial',
      zones_title: 'Base a Deltebre, servei àgil a tot el Baix Ebre i Montsià',
      zones_text:
        "Ens trobem al Carrer de la Independència, 38, a Deltebre. Ens desplacem habitualment arreu de les Terres de l'Ebre tant per a instal·lacions noves d'aerotèrmia o fotovoltaica com per a reparacions ràpides.",
      ws_addr_lbl: 'Ubicació',
      ws_tel_lbl: 'Telèfon i WhatsApp',
      zones_muni_title: 'Poblacions on treballem habitualment:',
      zones_btn_maps: 'Obrir a Google Maps',
      zones_btn_review: 'Deixa una ressenya a Google',

      faq_kicker: 'Respostes ràpides',
      faq_title: 'Preguntes freqüents sobre els nostres serveis',
      faq_1_q: 'Com puc saber quanta potència de plaques solars o aerotèrmia necessito?',
      faq_1_a:
        "Revisem el teu consum elèctric anual, l'orientació de la teulada i les necessitats de climatització per dimensionar l'equip exacte i evitar pagar per potència que no faràs servir.",
      faq_2_q: "Feu reparacions petites o avaries d'urgència a domicili?",
      faq_2_a:
        "Sí. Tant si és una fuita d'aigua al bany, un diferencial que salta com el canvi d'un termo o d'un endoll, ens pots trucar o enviar un WhatsApp amb foto al 600 41 39 39.",
      faq_3_q: 'Us desplaceu fora de Deltebre, com a Amposta o Tortosa?',
      faq_3_a:
        "Sí, treballem habitualment a Deltebre, Amposta, Tortosa, Sant Jaume d'Enveja, L'Ampolla, La Ràpita, Camarles i la resta de poblacions de les Terres de l'Ebre.",
      faq_4_q: 'Instal·leu termos elèctrics i cuines de gas butà?',
      faq_4_a:
        'Sí, fem la substitució i posada en marxa de termos elèctrics, escalfadors, cuines de gas butà o natural, aigüeres i aixeteria completa.',
      faq_5_q: 'Treballeu per a segones residències i locals comercials?',
      faq_5_a:
        'Sí, fem posades a punt de temporada, manteniment de climatització, revisió elèctrica i fontaneria per a apartaments turístics, comerços i restaurants de la zona.',

      cnt_kicker: 'Contacte directe',
      cnt_title: 'Parlem de la teva instal·lació o avaria',
      cnt_intro:
        "Truca'ns, envia'ns una foto o àudio per WhatsApp al 600 41 39 39 o omple el formulari per demanar pressupost sense compromís.",
      cnt_mob_lbl: 'Telèfon directe',
      cnt_wa_val: 'Envia fotos o consulta al 600 41 39 39',
      cnt_rev_lbl: 'Ressenya a Google',
      cnt_rev_val: 'Deixa la teva valoració a Google',
      cnt_addr_lbl: 'Adreça',

      form_title: 'Sol·licitud de pressupost o avís',
      form_name_lbl: 'Nom i cognoms *',
      form_name_ph: 'Ex: Joan Martínez',
      form_phone_lbl: 'Telèfon de contacte *',
      form_phone_ph: 'Ex: 600 000 000',
      form_town_lbl: 'Municipi',
      form_town_ph: 'Ex: Deltebre / Amposta',
      form_msg_lbl: 'Què necessites instal·lar o reparar? *',
      form_msg_ph: "Explica'ns breument el servei (aire condicionat, plaques solars, termo, avaria elèctrica o d'aigua)...",
      form_submit: 'Preparar sol·licitud',
      form_note: "També ens pots enviar fotos de l'equip o avaria per WhatsApp al 600 41 39 39 per agilitzar la resposta.",

      footer_desc:
        "Instal·lacions d'aerotèrmia, energia fotovoltaica, climatització, electricitat, fontaneria i gas a Deltebre i les Terres de l'Ebre.",
      footer_nav_h: 'Seccions',
      footer_cnt_h: 'Dades de contacte',
      footer_bottom_tag: 'Aerotèrmia · Fotovoltaica · Climatització · Electricitat · Fontaneria'
    },
    es: {
      skip_link: 'Saltar al contenido principal',
      topbar_area: "Servicio en todas las Terres de l'Ebre",
      brand_sub: 'Instalaciones · Deltebre',
      nav_services: 'Servicios',
      nav_quote: 'Presupuesto',
      nav_opinions: 'Opiniones',
      nav_zones: 'Zonas',
      nav_contact: 'Contacto',
      nav_reviews: 'Deja una reseña',
      nav_cta: 'Pedir presupuesto',
      nav_faq: 'Preguntas frecuentes',
      mobile_call: 'Llamar ahora: 600 41 39 39',
      mobile_whatsapp: 'Abrir WhatsApp',

      hero_eyebrow: 'Instalaciones y mantenimientos integrales',
      hero_title: 'Instalaciones de aerotermia, climatización, electricidad y fontanería en Deltebre',
      hero_subtitle:
        "Soluciones completas para hogares, segundas residencias y negocios de las Terres de l'Ebre: placas solares fotovoltaicas, aire acondicionado, cuadros eléctricos, termos, gas y reparaciones urgentes.",
      hero_cta_primary: 'Configurar presupuesto',
      hero_cta_call: 'Llamar: 600 41 39 39',
      trust_1_title: 'Aerotermia y solar',
      trust_1_desc: 'Máximo ahorro energético',
      trust_2_title: 'Atención directa',
      trust_2_desc: 'Trato personal en el 600 41 39 39',
      trust_3_title: 'Servicio integral',
      trust_3_desc: 'Luz, agua, clima y gas',
      trust_4_title: "Terres de l'Ebre",
      trust_4_desc: 'Deltebre, Amposta y Tortosa',
      hero_card_title: 'Instalaciones eficientes y seguras',
      hero_card_meta: 'Autoconsumo fotovoltaico, aerotermia, climatización y mantenimiento integral',

      services_kicker: 'Áreas de especialización',
      services_title: 'Un solo técnico de confianza para todas tus instalaciones',
      services_intro:
        'Desde una avería urgente de agua o luz hasta la climatización completa o la instalación solar de una vivienda o comercio en el Delta y alrededores.',

      srv_1_title: 'Climatización y Aerotermia',
      srv_1_desc:
        'Instalación y mantenimiento de equipos de aire acondicionado inverter, bombas de calor de aerotermia para calefacción y agua caliente sanitaria, y climatización eficiente.',
      srv_1_t1: 'Aire acondicionado split/conductos',
      srv_1_t2: 'Aerotermia',
      srv_1_t3: 'Carga y puesta a punto',

      srv_2_title: 'Energía Fotovoltaica y Autoconsumo',
      srv_2_desc:
        'Montaje de placas solares fotovoltaicas para viviendas y pequeños negocios, inversores híbridos, monitorización de consumo y optimización de la factura eléctrica.',
      srv_2_t1: 'Placas solares',
      srv_2_t2: 'Inversores y baterías',
      srv_2_t3: 'Ahorro en factura',

      srv_3_title: 'Electricidad y Mantenimiento',
      srv_3_desc:
        'Cuadros eléctricos, protecciones diferenciales, renovación de cableado, iluminación LED interior y exterior, resolución de averías y mantenimiento de locales.',
      srv_3_t1: 'Cuadros y protecciones',
      srv_3_t2: 'Iluminación LED',
      srv_3_t3: 'Detección de averías',

      srv_4_title: 'Fontanería, Termos y Gas',
      srv_4_desc:
        'Instalación y sustitución de termos eléctricos, cocinas de gas butano o natural, grifería, fregaderos, reparación de fugas de agua y reforma de puntos de agua.',
      srv_4_t1: 'Termos eléctricos',
      srv_4_t2: 'Cocinas de gas butano',
      srv_4_t3: 'Reparación de fugas',

      quote_kicker: 'Presupuesto rápido por WhatsApp',
      quote_title: 'Indícanos qué necesitas en 30 segundos',
      quote_intro:
        'Elige la especialidad, el tipo de inmueble y tu municipio. Prepararemos el mensaje detallado para que lo envíes directamente al WhatsApp de Gustavo Franch.',
      cfg_step_1: '1. ¿Qué servicio necesitas?',
      cfg_srv_1: 'Climatización / Aerotermia',
      cfg_srv_2: 'Placas solares fotovoltaicas',
      cfg_srv_3: 'Electricidad',
      cfg_srv_4: 'Fontanería / Termo / Gas',
      cfg_step_2: '2. Tipo de inmueble',
      cfg_prop_1: 'Vivienda habitual',
      cfg_prop_2: 'Segunda residencia',
      cfg_prop_3: 'Comercio / Restauración',
      cfg_prop_4: 'Nave / Finca',
      cfg_step_3: '3. Tipo de actuación',
      cfg_scale_1: 'Nueva instalación',
      cfg_scale_2: 'Sustitución de equipo',
      cfg_scale_3: 'Reparación / Avería',
      cfg_step_4: '4. Municipio',
      cfg_town_other: "Otros municipios (Terres de l'Ebre)",
      sum_tag: 'FICHA DE AVISO / PRESUPUESTO',
      sum_badge: 'Sin compromiso',
      sum_title: 'Resumen de tu consulta',
      sum_lbl_service: 'Servicio',
      sum_lbl_property: 'Inmueble',
      sum_lbl_scale: 'Actuación',
      sum_lbl_town: 'Municipio',
      sum_note: 'Atención directa en el 600 41 39 39. Puedes adjuntar fotos de la instalación por WhatsApp.',
      sum_btn_wa: 'Enviar consulta por WhatsApp',
      sum_btn_form: 'Rellenar el formulario con estos datos',

      grev_heading: 'Qué opinan nuestros clientes',
      grev_rating_label: 'MUY BUENO',
      grev_based_prefix: 'A base de',
      grev_count: '6 reseñas',
      grev_leave_btn: 'Deja una reseña',
      grev_date_1: 'hace 2 años',
      grev_date_2: 'hace 2 años',
      grev_date_3: 'hace 1 año',
      grev_read_more: 'Leer más',
      grev_read_less: 'Leer menos',
      grev_text_3: 'Muy buen profesional.',

      proc_kicker: 'Cómo trabajamos',
      proc_title: 'Eficiencia, seguridad y trabajo bien hecho',
      proc_intro: 'Trato directo sin intermediarios. Desde la primera revisión hasta el mantenimiento de la instalación.',
      proc_1_title: 'Diagnóstico y asesoramiento',
      proc_1_desc: 'Valoramos el espacio, la potencia necesaria o la avería existente para recomendarte la solución más rentable.',
      proc_2_title: 'Presupuesto transparente',
      proc_2_desc: 'Te detallamos materiales, equipos de primeras marcas y mano de obra para que tengas el coste claro desde el principio.',
      proc_3_title: 'Instalación segura y limpia',
      proc_3_desc: 'Montaje cuidadoso cumpliendo normativa eléctrica, térmica y de gas, dejando el espacio recogido al terminar.',
      proc_4_title: 'Puesta en marcha y soporte',
      proc_4_desc: 'Comprobamos el rendimiento del equipo, te explicamos su funcionamiento y quedamos disponibles para cualquier mantenimiento.',

      zones_kicker: 'Cobertura territorial',
      zones_title: 'Base en Deltebre, servicio ágil en todo el Baix Ebre y Montsià',
      zones_text:
        "Nos encontramos en la Calle de la Independència, 38, en Deltebre. Nos desplazamos habitualmente por todas las Terres de l'Ebre tanto para instalaciones nuevas de aerotermia o fotovoltaica como para reparaciones rápidas.",
      ws_addr_lbl: 'Ubicación',
      ws_tel_lbl: 'Teléfono y WhatsApp',
      zones_muni_title: 'Poblaciones donde trabajamos habitualmente:',
      zones_btn_maps: 'Abrir en Google Maps',
      zones_btn_review: 'Deja una reseña en Google',

      faq_kicker: 'Respuestas rápidas',
      faq_title: 'Preguntas frecuentes sobre nuestros servicios',
      faq_1_q: '¿Cómo puedo saber cuánta potencia de placas solares o aerotermia necesito?',
      faq_1_a:
        'Revisamos tu consumo eléctrico anual, la orientación del tejado y las necesidades de climatización para dimensionar el equipo exacto y evitar pagar por potencia que no vas a usar.',
      faq_2_q: '¿Hacéis reparaciones pequeñas o averías urgentes a domicilio?',
      faq_2_a:
        'Sí. Tanto si es una fuga de agua en el baño, un diferencial que salta como el cambio de un termo o de un enchufe, puedes llamarnos o enviar un WhatsApp con foto al 600 41 39 39.',
      faq_3_q: '¿Os desplazáis fuera de Deltebre, como a Amposta o Tortosa?',
      faq_3_a:
        "Sí, trabajamos habitualmente en Deltebre, Amposta, Tortosa, Sant Jaume d'Enveja, L'Ampolla, La Ràpita, Camarles y el resto de poblaciones de las Terres de l'Ebre.",
      faq_4_q: '¿Instaláis termos eléctricos y cocinas de gas butano?',
      faq_4_a:
        'Sí, realizamos la sustitución y puesta en marcha de termos eléctricos, calentadores, cocinas de gas butano o natural, fregaderos y grifería completa.',
      faq_5_q: '¿Trabajáis para segundas residencias y locales comerciales?',
      faq_5_a:
        'Sí, hacemos puestas a punto de temporada, mantenimiento de climatización, revisión eléctrica y fontanería para apartamentos turísticos, comercios y restaurantes de la zona.',

      cnt_kicker: 'Contacto directo',
      cnt_title: 'Hablemos de tu instalación o avería',
      cnt_intro:
        'Llámanos, envíanos una foto o audio por WhatsApp al 600 41 39 39 o rellena el formulario para pedir presupuesto sin compromiso.',
      cnt_mob_lbl: 'Teléfono directo',
      cnt_wa_val: 'Envía fotos o consulta al 600 41 39 39',
      cnt_rev_lbl: 'Reseña en Google',
      cnt_rev_val: 'Deja tu valoración en Google',
      cnt_addr_lbl: 'Dirección',

      form_title: 'Solicitud de presupuesto o aviso',
      form_name_lbl: 'Nombre y apellidos *',
      form_name_ph: 'Ej: Joan Martínez',
      form_phone_lbl: 'Teléfono de contacto *',
      form_phone_ph: 'Ej: 600 000 000',
      form_town_lbl: 'Municipio',
      form_town_ph: 'Ej: Deltebre / Amposta',
      form_msg_lbl: '¿Qué necesitas instalar o reparar? *',
      form_msg_ph: 'Explícanos brevemente el servicio (aire acondicionado, placas solares, termo, avería eléctrica o de agua)...',
      form_submit: 'Preparar solicitud',
      form_note: 'También puedes enviarnos fotos del equipo o avería por WhatsApp al 600 41 39 39 para agilizar la respuesta.',

      footer_desc:
        "Instalaciones de aerotermia, energía fotovoltaica, climatización, electricidad, fontanería y gas en Deltebre y las Terres de l'Ebre.",
      footer_nav_h: 'Secciones',
      footer_cnt_h: 'Datos de contacto',
      footer_bottom_tag: 'Aerotermia · Fotovoltaica · Climatización · Electricidad · Fontanería'
    }
  };

  let currentLang = 'ca';
  const quoteState = {
    town: 'Deltebre'
  };

  function getSelectedOptionLabel(groupName) {
    const group = document.querySelector(`[data-config-group="${groupName}"]`);
    if (!group) return '';
    const active = group.querySelector('.option-pill.is-selected');
    if (!active) return '';
    return currentLang === 'es'
      ? active.dataset.valueEs || active.textContent.trim()
      : active.dataset.value || active.textContent.trim();
  }

  function buildWhatsAppMessage() {
    const service = getSelectedOptionLabel('service');
    const property = getSelectedOptionLabel('property');
    const scale = getSelectedOptionLabel('scale');
    const town = document.getElementById('cfg-town')?.value || quoteState.town;

    if (currentLang === 'es') {
      return `Hola Gustavo, me gustaría pedir presupuesto / aviso:\n• Servicio: ${service}\n• Inmueble: ${property}\n• Actuación: ${scale}\n• Municipio: ${town}`;
    }
    return `Hola Gustavo, m'agradaria demanar pressupost / avís:\n• Servei: ${service}\n• Immoble: ${property}\n• Actuació: ${scale}\n• Municipi: ${town}`;
  }

  function updateQuoteSummary() {
    const service = getSelectedOptionLabel('service');
    const property = getSelectedOptionLabel('property');
    const scale = getSelectedOptionLabel('scale');
    const townEl = document.getElementById('cfg-town');
    const town = townEl ? townEl.value : quoteState.town;

    const sumService = document.getElementById('sum-service');
    const sumProperty = document.getElementById('sum-property');
    const sumScale = document.getElementById('sum-scale');
    const sumTown = document.getElementById('sum-town');
    const waBtn = document.getElementById('cfg-whatsapp-btn');

    if (sumService) sumService.textContent = service;
    if (sumProperty) sumProperty.textContent = property;
    if (sumScale) sumScale.textContent = scale;
    if (sumTown) sumTown.textContent = town;

    if (waBtn) {
      waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
    }
  }

  function refreshExpandButtons() {
    const dict = translations[currentLang];
    document.querySelectorAll('.greview-card__more').forEach((btn) => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.textContent = expanded ? dict.grev_read_less : dict.grev_read_more;
    });
  }

  function applyLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    updateQuoteSummary();
    refreshExpandButtons();
  }

  function initHeaderAndMenu() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');

    window.addEventListener(
      'scroll',
      () => {
        if (header) {
          header.classList.toggle('is-scrolled', window.scrollY > 12);
        }
      },
      { passive: true }
    );

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        drawer.hidden = isOpen;
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          toggle.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        });
      });
    }
  }

  function initConfigurator() {
    document.querySelectorAll('[data-config-group]').forEach((group) => {
      group.querySelectorAll('.option-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          group.querySelectorAll('.option-pill').forEach((item) => item.classList.remove('is-selected'));
          pill.classList.add('is-selected');
          updateQuoteSummary();
        });
      });
    });

    const townSelect = document.getElementById('cfg-town');
    if (townSelect) {
      townSelect.addEventListener('change', () => {
        quoteState.town = townSelect.value;
        updateQuoteSummary();
      });
    }

    const toFormBtn = document.getElementById('cfg-to-form-btn');
    if (toFormBtn) {
      toFormBtn.addEventListener('click', () => {
        const townInput = document.getElementById('f-town');
        const msgInput = document.getElementById('f-message');
        const contactSec = document.getElementById('contacte');

        if (townInput && townSelect) {
          townInput.value = townSelect.value;
        }
        if (msgInput) {
          msgInput.value = buildWhatsAppMessage();
        }
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => {
            document.getElementById('f-name')?.focus();
          }, 400);
        }
      });
    }

    updateQuoteSummary();
  }

  function initReviewExpanders() {
    document.querySelectorAll('.greview-card__more').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.expandTarget;
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;

        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !isExpanded;
        btn.setAttribute('aria-expanded', String(nextExpanded));
        targetEl.classList.toggle('is-clamped', !nextExpanded);
        refreshExpandButtons();
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const answerId = btn.getAttribute('aria-controls');
        const answer = answerId ? document.getElementById(answerId) : null;

        btn.setAttribute('aria-expanded', String(!expanded));
        if (answer) {
          answer.hidden = expanded;
        }
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('quote-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('f-name').value.trim();
      const phone = document.getElementById('f-phone').value.trim();
      const town = document.getElementById('f-town').value.trim();
      const message = document.getElementById('f-message').value.trim();

      feedback.hidden = false;
      feedback.classList.remove('is-error', 'is-success');

      if (!name || !phone || !message) {
        feedback.classList.add('is-error');
        feedback.textContent =
          currentLang === 'es'
            ? 'Por favor, completa tu nombre, teléfono y una breve descripción del servicio.'
            : 'Si us plau, completa el teu nom, telèfon i una breu descripció del servei.';
        return;
      }

      const fullText =
        currentLang === 'es'
          ? `Hola Gustavo Franch, soy ${name} (Tel: ${phone}${town ? ', ' + town : ''}).\nConsulta: ${message}`
          : `Hola Gustavo Franch, soc ${name} (Tel: ${phone}${town ? ', ' + town : ''}).\nConsulta: ${message}`;
      const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;

      feedback.classList.add('is-success');
      feedback.innerHTML = '';

      const textNode = document.createElement('div');
      textNode.textContent =
        currentLang === 'es'
          ? 'Solicitud preparada correctamente. Puedes enviarla ahora mismo por WhatsApp o llamarnos al 600 41 39 39.'
          : 'Sol·licitud preparada correctament. Pots enviar-la ara mateix per WhatsApp o trucar-nos al 600 41 39 39.';

      const waLink = document.createElement('a');
      waLink.href = waHref;
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.className = 'form-feedback__wa';
      waLink.textContent =
        currentLang === 'es' ? 'Enviar esta solicitud por WhatsApp →' : 'Enviar aquesta sol·licitud per WhatsApp →';

      feedback.appendChild(textNode);
      feedback.appendChild(waLink);
    });
  }

  function initRevealObserver() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-ready');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.lang);
      });
    });

    initHeaderAndMenu();
    initConfigurator();
    initReviewExpanders();
    initFaq();
    initContactForm();
    initRevealObserver();
  });
})();
