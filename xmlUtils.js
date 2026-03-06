const fs = require("fs");
const xml2js = require("xml2js");

/**
 * Читает XML файл и парсит его в JSON
 * @param {string} filePath Путь к файлу
 * @param {function} callback
 */
const readXML = (filePath, callback) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) return callback(err);
        const parser = new xml2js.Parser();
        parser.parseString(data, (err, result) => {
            if (err) return callback(err);
            callback(null, result);
        });
    });
};

/**
 * Конвертирует JSON в XML и записывает в файл
 * @param {string} filePath Путь к файлу
 * @param {object} jsonContent Данные для записи
 * @param {function} callback
 */
const writeXML = (filePath, jsonContent, callback) => {
    const builder = new xml2js.Builder();
    const xml = builder.buildObject(jsonContent);
    fs.writeFile(filePath, xml, "utf8", callback);
};

module.exports = {
    readXML,
    writeXML
};
