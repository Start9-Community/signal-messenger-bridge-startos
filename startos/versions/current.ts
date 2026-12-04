import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.102:0',
  releaseNotes: {
    en_US: `Updates signal-cli-rest-api to 0.102 and signal-cli to 0.14.10.

- The image now ships OpenJDK 25.0.5.1, which fixes Java4Shell (CVE-2026-114938). The workaround this package added in 0.101:2 is no longer needed and is removed.
- Fixes an upstream path traversal: a crafted attachment sent by an API client could overwrite files in this service's Signal data.
- Signal accounts without a phone number can be linked. List Signal Accounts shows the account ID a client uses in place of the number.
- API clients: GET /v1/accounts now returns objects with "number" and "aci" instead of bare numbers, and an attachment filename containing spaces or special characters is rejected unless it is quoted.
- New Receive Mode option in Signal Settings. Manual keeps messages queued on Signal's servers while no client is connected to the receive stream, instead of dropping them. The default behavior is unchanged.
- Adds an upstream endpoint that ends a group for everyone.
- Back up before updating: signal-cli upgrades the account database from schema 31 to 32. Returning to the previous version requires restoring a pre-update backup.
- [Upstream release notes](https://github.com/bbernhard/signal-cli-rest-api/releases/tag/0.102).`,
    es_ES: `Actualiza signal-cli-rest-api a 0.102 y signal-cli a 0.14.10.

- La imagen incluye ahora OpenJDK 25.0.5.1, que corrige Java4Shell (CVE-2026-114938). La mitigación que este paquete añadió en 0.101:2 ya no es necesaria y se elimina.
- Corrige un salto de directorio del proyecto original: un adjunto manipulado enviado por un cliente de la API podía sobrescribir archivos de los datos de Signal de este servicio.
- Se pueden vincular cuentas de Signal sin número de teléfono. Listar cuentas de Signal muestra el ID de cuenta que un cliente usa en lugar del número.
- Clientes de la API: GET /v1/accounts ahora devuelve objetos con "number" y "aci" en lugar de solo números, y un nombre de archivo adjunto con espacios o caracteres especiales se rechaza salvo que vaya entre comillas.
- Nueva opción Modo de recepción en Ajustes de Signal. Manual mantiene los mensajes en cola en los servidores de Signal mientras ningún cliente está conectado al flujo de recepción, en lugar de descartarlos. El comportamiento predeterminado no cambia.
- Añade un endpoint del proyecto original que finaliza un grupo para todos.
- Haz una copia de seguridad antes de actualizar: signal-cli actualiza la base de datos de cuentas del esquema 31 al 32. Para volver a la versión anterior es necesario restaurar una copia de seguridad previa a la actualización.
- [Notas de la versión del proyecto original](https://github.com/bbernhard/signal-cli-rest-api/releases/tag/0.102).`,
    de_DE: `Aktualisiert signal-cli-rest-api auf 0.102 und signal-cli auf 0.14.10.

- Das Image enthält jetzt OpenJDK 25.0.5.1, das Java4Shell (CVE-2026-114938) behebt. Die Abhilfe, die dieses Paket in 0.101:2 eingeführt hat, ist nicht mehr nötig und wurde entfernt.
- Behebt eine Path-Traversal-Lücke in Upstream: Ein präparierter Anhang, den ein API-Client sendet, konnte Dateien in den Signal-Daten dieses Dienstes überschreiben.
- Signal-Konten ohne Telefonnummer können gekoppelt werden. „Signal-Konten auflisten“ zeigt die Konto-ID, die ein Client anstelle der Nummer verwendet.
- API-Clients: GET /v1/accounts liefert jetzt Objekte mit "number" und "aci" statt bloßer Nummern, und ein Anhang-Dateiname mit Leerzeichen oder Sonderzeichen wird abgelehnt, sofern er nicht in Anführungszeichen steht.
- Neue Option „Empfangsmodus“ in den Signal-Einstellungen. „Manuell“ hält Nachrichten auf den Signal-Servern in der Warteschlange, solange kein Client mit dem Empfangsstream verbunden ist, statt sie zu verwerfen. Das Standardverhalten bleibt unverändert.
- Ergänzt einen Upstream-Endpunkt, der eine Gruppe für alle beendet.
- Vor dem Update ein Backup erstellen: signal-cli aktualisiert die Kontodatenbank von Schema 31 auf 32. Eine Rückkehr zur vorherigen Version erfordert die Wiederherstellung eines Backups von vor dem Update.
- [Upstream-Versionshinweise](https://github.com/bbernhard/signal-cli-rest-api/releases/tag/0.102).`,
    pl_PL: `Aktualizuje signal-cli-rest-api do 0.102 i signal-cli do 0.14.10.

- Obraz zawiera teraz OpenJDK 25.0.5.1, co usuwa podatność Java4Shell (CVE-2026-114938). Zabezpieczenie dodane przez ten pakiet w 0.101:2 nie jest już potrzebne i zostało usunięte.
- Naprawia lukę path traversal w projekcie źródłowym: spreparowany załącznik wysłany przez klienta API mógł nadpisać pliki w danych Signal tej usługi.
- Można powiązać konta Signal bez numeru telefonu. Wyświetl konta Signal pokazuje identyfikator konta, którego klient używa zamiast numeru.
- Klienci API: GET /v1/accounts zwraca teraz obiekty z polami "number" i "aci" zamiast samych numerów, a nazwa pliku załącznika zawierająca spacje lub znaki specjalne jest odrzucana, jeśli nie jest ujęta w cudzysłów.
- Nowa opcja Tryb odbioru w Ustawieniach Signal. Tryb Ręczny utrzymuje wiadomości w kolejce na serwerach Signal, gdy żaden klient nie jest podłączony do strumienia odbioru, zamiast je odrzucać. Domyślne zachowanie się nie zmienia.
- Dodaje punkt końcowy projektu źródłowego, który kończy grupę dla wszystkich.
- Przed aktualizacją wykonaj kopię zapasową: signal-cli aktualizuje bazę danych kont ze schematu 31 do 32. Powrót do poprzedniej wersji wymaga przywrócenia kopii zapasowej sprzed aktualizacji.
- [Informacje o wydaniu projektu źródłowego](https://github.com/bbernhard/signal-cli-rest-api/releases/tag/0.102).`,
    fr_FR: `Met à jour signal-cli-rest-api vers 0.102 et signal-cli vers 0.14.10.

- L’image embarque désormais OpenJDK 25.0.5.1, qui corrige Java4Shell (CVE-2026-114938). L’atténuation ajoutée par ce paquet dans 0.101:2 n’est plus nécessaire et a été retirée.
- Corrige une traversée de répertoires du projet amont : une pièce jointe piégée envoyée par un client de l’API pouvait écraser des fichiers dans les données Signal de ce service.
- Les comptes Signal sans numéro de téléphone peuvent être liés. Lister les comptes Signal affiche l’identifiant du compte qu’un client utilise à la place du numéro.
- Clients de l’API : GET /v1/accounts renvoie désormais des objets avec "number" et "aci" au lieu de simples numéros, et un nom de fichier de pièce jointe contenant des espaces ou des caractères spéciaux est refusé s’il n’est pas entre guillemets.
- Nouvelle option Mode de réception dans les Paramètres Signal. Manuel garde les messages en file d’attente sur les serveurs de Signal tant qu’aucun client n’est connecté au flux de réception, au lieu de les supprimer. Le comportement par défaut ne change pas.
- Ajoute un point de terminaison du projet amont qui met fin à un groupe pour tous.
- Effectuez une sauvegarde avant la mise à jour : signal-cli fait passer la base de données des comptes du schéma 31 au schéma 32. Revenir à la version précédente nécessite de restaurer une sauvegarde antérieure à la mise à jour.
- [Notes de version du projet amont](https://github.com/bbernhard/signal-cli-rest-api/releases/tag/0.102).`,
  },
  migrations: {
    up: async ({ effects }) => {},
    // One-way on purpose: signal-cli 0.14.10 moves the account database to
    // schema 32, and 0.14.8 refuses to open a database newer than its own.
    down: IMPOSSIBLE,
  },
})
