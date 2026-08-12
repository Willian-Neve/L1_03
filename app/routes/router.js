const express = require("express");
const router = express.Router();

const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index", {
        retorno: null,
        valores: { salario: "" },
        erros: []
    });
});

router.post(
    "/resultado",

    body("salario")
        .notEmpty()
        .withMessage("Digite o seu salário.")
        .isFloat({ min: 0 })
        .withMessage("O salário deve ser um número maior ou igual a zero."),

    (req, res) => {
        const erros = validationResult(req);

        if (!erros.isEmpty()) {
            return res.render("pages/index", {
                retorno: null,
                valores: {
                    salario: req.body.salario
                },
                erros: erros.array()
            });
        }

        let salario = Number(req.body.salario);
        let reajuste;

        if (salario <= 1400) {
            reajuste = 0.15;
        } else if (salario <= 4500) {
            reajuste = 0.10;
        } else if (salario <= 10000) {
            reajuste = 0.075;
        } else {
            reajuste = 0.05;
        }

        let aumento = salario * reajuste;
        let novoSalario = salario + aumento;
        let percentual = reajuste * 100;

        let json = {
            SalarioAntigo: salario,
            NovoSalario: novoSalario,
            PercentualDeAumento: percentual,
            ValorAumento: aumento
        };

        res.render("pages/index", {
            retorno: json,
            valores: {
                salario: req.body.salario
            },
            erros: []
        });
    }
);

module.exports = router;