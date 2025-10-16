export default function error(err) {
    return err.errors ? Object.values(err)[0].nessage : err.message;
}
