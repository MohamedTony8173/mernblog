import jwt from "jsonwebtoken";

function verifyToken(req, res, next) {
  const authToken = req.headers.authorization;
  if (authToken) {
    const token = authToken.split(" ")[1];
    try {
      const payloadDecoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payloadDecoded;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid token , access denied" });
    }
  } else {
    return res
      .status(403)
      .json({ message: "token not provided , access denied" });
  }
}

// verify Token and admin
function verifyTokenAndAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (!req.user.isAdmin) {
      return res
        .status(403)
        .json({ message: "you don't have permission to access this" });
    } else {
      next();
    }
  });
}

// verify Token and only user
function verifyTokenAndOnlyUser(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user.id !== req.params.id) {
      return res
        .status(403)
        .json({ message: "you don't have permission to access this" });
    } else {
      next();
    }
  });
}

// verify Token and only user or admin
function verifyTokenAndOnlyUserAndAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user.id === req.params.id || req.user.isAdmin) {
      next();
    } else {
      return res
        .status(403)
        .json({ message: "you don't have permission to access this" });
    }
  });
}

export {
  verifyToken,
  verifyTokenAndAdmin,
  verifyTokenAndOnlyUser,
  verifyTokenAndOnlyUserAndAdmin,
};
