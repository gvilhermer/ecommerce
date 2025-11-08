$(document).ready(function(){
    $.ajax({
        url: "produtos.json",
        type: "GET",
        dataType: "json",

        success: function(xhr){
            xhr.mercadoria.forEach(p => {
                var conteudo = $(".conteudo")
                var minhadiv = $("<div class='card'></div>")
                conteudo.append(minhadiv)
                minhadiv.append("<img src='" + p.imagem + "' alt=''>")
                minhadiv.append("<h5 class='nome_produto'>" + p.nome + "</h5>")
                minhadiv.append("<p class='descricao'>" + p.descricao + "</p>")
                minhadiv.append("<h4 class='preco'>R$<span class='preco_float'>" + parseFloat(p.preco).toFixed(2) + "</span></h4>")
                minhadiv.append("<button class='btnAdd'>Adicionar ao carrinho</button>")
            });
            var total = 0;
            $("#span_total").text(total.toFixed(2))

            function mensagem(){
                if(total === 0){
                    $(".div_carrinho").prepend("<p id='msg'>Seu carrinho está vazio</p>")
            }
                else {
                    $("#msg").remove()
            }
            }

            $(document).on("click", ".btnAdd", function(){
                let div_compra = $("<div class='divcompra'></div>")
                let name = $(this).siblings(".nome_produto").html()
                let valor_float = $(this).siblings(".preco").find(".preco_float").text()
                let btnRem = $("<button class='btnRem'>Remover</button>")
                let nomebotao = $("<div class='namebtn'></div>")
                nomebotao.append("<p>" + name + "</p>")
                nomebotao.append(btnRem)
                div_compra.append(nomebotao)
                div_compra.append("<p class='valor_txt'>R$ <span class='valor_float'>" + valor_float + "</span></p>")
                $(".div_carrinho").append(div_compra)
                total += parseFloat(valor_float)
                $("#span_total").text(total.toFixed(2))
                mensagem()
            });

            $(document).on("click", ".btnRem", function(){
                let divRemove = $(this).closest(".divcompra")
                let valor_remove = $(divRemove).find(".valor_float").text()
                total -= parseFloat(valor_remove)
                $("#span_total").text(total.toFixed(2))
                divRemove.remove()
                mensagem()
            });

        },
        error: function(xhr){
            alert("Erro: " + xhr.status + "\nMensagem de erro: " + xhr.StatusText)
        }
    });
});