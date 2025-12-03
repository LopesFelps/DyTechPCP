const nodemailer = require("nodemailer");

/**
 * Cria um transporter do Nodemailer
 */
function createTransporter() {
    return nodemailer.createTransporter({
        host: process.env.EMAIL_HOST,
        port: parseInt(process.env.EMAIL_PORT),
        secure: false, // true para 465, false para outras portas
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });
}

/**
 * Envia e-mail de notificação de novo orçamento
 * @param {Object} orcamento - Dados do orçamento
 * @param {Array} itens - Itens do orçamento
 */
async function enviarEmailOrcamento(orcamento, itens) {
    try {
        const transporter = createTransporter();

        // Monta lista de itens
        const listaItens = itens.map((item, index) => 
            `${index + 1}. ${item.descricao} - Quantidade: ${item.quantidade}${item.observacoes ? ` (${item.observacoes})` : ''}`
        ).join('\n');

        // E-mail para o cliente
        const emailCliente = {
            from: process.env.EMAIL_FROM,
            to: orcamento.cliente_email,
            subject: 'Orçamento Recebido - Papelaria Central Parque',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background-color: #6B3FA0; padding: 20px; text-align: center;">
                        <h1 style="color: white; margin: 0;">Papelaria Central Parque</h1>
                    </div>
                    <div style="padding: 30px; background-color: #f9f9f9;">
                        <h2 style="color: #6B3FA0;">Olá, ${orcamento.cliente_nome}!</h2>
                        <p>Recebemos sua solicitação de orçamento e em breve entraremos em contato.</p>
                        
                        <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h3 style="color: #6B3FA0; margin-top: 0;">Detalhes da Solicitação:</h3>
                            <p><strong>Número do Orçamento:</strong> #${orcamento.id}</p>
                            <p><strong>Data:</strong> ${new Date(orcamento.data_criacao).toLocaleString('pt-BR')}</p>
                            
                            <h4 style="color: #6B3FA0;">Itens Solicitados:</h4>
                            <pre style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${listaItens}</pre>
                            
                            ${orcamento.mensagem ? `
                                <h4 style="color: #6B3FA0;">Mensagem:</h4>
                                <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${orcamento.mensagem}</p>
                            ` : ''}
                        </div>
                        
                        <p>Nossa equipe analisará sua solicitação e retornará com o orçamento em até 24 horas úteis.</p>
                        
                        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                            <p style="margin: 5px 0;"><strong>Papelaria Central Parque</strong></p>
                            <p style="margin: 5px 0;">Rua José Tótora, 1041 - Jardim Vera Cruz, Sorocaba - SP</p>
                            <p style="margin: 5px 0;">Telefone: (15) 99752-3463</p>
                            <p style="margin: 5px 0;">E-mail: sac@papelariacentralparque.com.br</p>
                        </div>
                    </div>
                </div>
            `
        };

        // E-mail para a papelaria (notificação interna)
        const emailPapelaria = {
            from: process.env.EMAIL_FROM,
            to: process.env.EMAIL_USER,
            subject: `Novo Orçamento #${orcamento.id} - ${orcamento.cliente_nome}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background-color: #6B3FA0; padding: 20px;">
                        <h1 style="color: white; margin: 0;">Novo Orçamento Recebido</h1>
                    </div>
                    <div style="padding: 30px; background-color: #f9f9f9;">
                        <h2 style="color: #6B3FA0;">Orçamento #${orcamento.id}</h2>
                        
                        <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                            <h3 style="color: #6B3FA0; margin-top: 0;">Dados do Cliente:</h3>
                            <p><strong>Nome:</strong> ${orcamento.cliente_nome}</p>
                            <p><strong>E-mail:</strong> ${orcamento.cliente_email}</p>
                            <p><strong>Telefone:</strong> ${orcamento.cliente_telefone || 'Não informado'}</p>
                            <p><strong>Data:</strong> ${new Date(orcamento.data_criacao).toLocaleString('pt-BR')}</p>
                            
                            <h4 style="color: #6B3FA0;">Itens Solicitados:</h4>
                            <pre style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">${listaItens}</pre>
                            
                            ${orcamento.mensagem ? `
                                <h4 style="color: #6B3FA0;">Mensagem do Cliente:</h4>
                                <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${orcamento.mensagem}</p>
                            ` : ''}
                        </div>
                        
                        <p style="background-color: #fff3cd; padding: 15px; border-radius: 5px; border-left: 4px solid #ffc107;">
                            <strong>Ação necessária:</strong> Entre em contato com o cliente para enviar o orçamento.
                        </p>
                    </div>
                </div>
            `
        };

        // Envia ambos os e-mails
        await transporter.sendMail(emailCliente);
        await transporter.sendMail(emailPapelaria);

        console.log(`✓ E-mails de orçamento #${orcamento.id} enviados com sucesso`);
        return true;
    } catch (error) {
        console.error("✗ Erro ao enviar e-mail:", error.message);
        // Não lança erro para não bloquear o cadastro do orçamento
        return false;
    }
}

/**
 * Envia e-mail de teste
 */
async function enviarEmailTeste() {
    try {
        const transporter = createTransporter();
        
        await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: process.env.EMAIL_USER,
            subject: 'Teste de Configuração - Papelaria Central Parque',
            html: '<h1>E-mail configurado com sucesso!</h1><p>O sistema de e-mails está funcionando corretamente.</p>'
        });

        console.log("✓ E-mail de teste enviado com sucesso");
        return true;
    } catch (error) {
        console.error("✗ Erro ao enviar e-mail de teste:", error.message);
        return false;
    }
}

module.exports = {
    enviarEmailOrcamento,
    enviarEmailTeste
};
