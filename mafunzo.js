// Kiungo cha mafunzo kwa kurasa zote. HTML ina kiungo pia iwapo JavaScript imezimwa.
const groupMafunzo = "https://chat.whatsapp.com/H8bulk3iFaCLd8ItZNcSw5";
document.querySelectorAll("a.join").forEach(link => { link.href = groupMafunzo; });

// Kwa /mfumo kwenye domain binafsi ya HTTPS, ongeza hostname hapa.
window.jeddyDomains = [];
