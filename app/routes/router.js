const express = require("express");
const router = express.Router();



router.get("/", (req, res) => {
    res.render("pages/index", {retorno: null, valores: {salario:""}})
})

router.post("/resultado", (req, res) => {
    let salario = Number(req.body.salario)
    if(salario <= 1400) {
        var reajuste = 0.15
    } else if(salario > 1400 && salario <= 4500) {
        var reajuste = 0.10
    }else if(salario > 4500 && salario <= 10000) {
        var reajuste = 0.075
    }else if(salario > 10000) {
        var reajuste = 0.05
    }
    let aumento = salario * reajuste
    let novoSalario = salario + aumento
    let percentual = reajuste * 100
    let json = {SalarioAntigo: salario, NovoSalario: novoSalario, PercentualDeAumento: percentual, ValorAumento: aumento}
    res.render("pages/index", {retorno: json, valores: {salario: req.body.salario}})

})  

module.exports = router;