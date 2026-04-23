const jwt = require("jsonwebtoken");


async function authArtist(req, res, next) {

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Token missing - please login" })
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "artist") {
            return res.status(403).json({ message: "Access denied - Artists only" })
        }

        req.user = decoded;

        next()

    }
    catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" })
    }

}

async function authUser(req, res, next) {

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Token missing - please login" })
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log("Authenticated user:", decoded);

        if (decoded.role !== "user" && decoded.role !== "artist") {
            console.log("Access denied for role:", decoded.role);
            return res.status(403).json({ message: "Access denied" })
        }

        req.user = decoded;

        next()


    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" })
    }

}

async function authAny(req, res, next) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Token missing - please login" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}


module.exports = { authArtist, authUser, authAny }