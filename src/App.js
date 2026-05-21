import './App.css'
import Cartao from './components/cartao'


function Titulo(){
  return (
    <div className="titulo">
        
        <h1> Hotmart </h1>
    </div>
    

  );

 }

function Mensagem(){
  return<h2>Aqui o seu negócio digital acontece! </h2>
 }

 function Texto(){
  return <h5>Desbloqueie as ferramentas e o 
    suporte que os top players usam para escalar seus 
    resultados: Canva PRO, Manychat PRO, gerente de contas 
    e muito mais. </h5>
 }


 function BotaoEntrar(){
  return <button> Cadastre-se agora </button>
 }
 function App(){
  return(
    <div className="caixa">
     <Titulo/>
     <Mensagem/> 
     <Texto/>
   <div className="cards">
   <Cartao
    img="trabalhooo.png"
    title="Comece com os mesmos benefícios de quem já fatura alto na HotmartTitulo"
    Text="Desbloqueie as ferramentas e o suporte que os top players usam para escalar seus resultados."
    Button="descubra mais"
  />
  <Cartao
    img="2.png"
    title="Encante com nossa área de membros e aumente até 14% de recompra."
    Text="Gamificação e personalização: seu conteúdo irresistível."
    Button="descubra mais"
  /> 
  <Cartao
    img="4.png"
    title="Seu próximo passo no digital acontece aqui."
    Text="Gamificação e personalização: seu conteúdo irresistível."
    Button="Descubra mais"
  />
</div>
     <BotaoEntrar/>
  </div>
  );
 }


export default App;
