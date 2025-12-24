import Url from "../models/url.model.js";
import { generateCode } from "../utils/generateCode.js";

export const postUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ message: "Long URL is required" });
    }

    let validUrl;
    try {
      validUrl = new URL(longUrl).toString();
    } catch (err) {
      return res.status(400).json({ message: "Invalid URL format" });
    }

    const code = generateCode(6);
    const shortUrl = `${process.env.BASE_URL}/${code}`;

    const newUrl = await Url.create({
      longUrl: validUrl,
      shortCode: code,
      shortUrl,
    });

    res.json(newUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const redirectUrl = async (req, res) => {
  try {
    const code = req.params.code;

    const urlData = await Url.findOne({ shortCode: code });

    if (!urlData) return res.status(404).json({ message: "URL not found" });

    urlData.clicks++;
    await urlData.save();

    return res.redirect(urlData.longUrl);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllUrl = async (req, res) => {
  try {
    const urls = await Url.find();
    res.json(urls);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteUrl = async (req, res) => {
  try {
    const code = req.params.code;

    const deleted = await Url.findOneAndDelete({ shortCode: code });

    if (!deleted) {
      return res.status(404).json({ message: "URL not found" });
    }

    res.json({ message: "URL deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;
    const code = req.params.code;

    const updated = await Url.findByIdAndUpdate(
      { shortCode: code },
      { longUrl },
      { new: true }
    );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
