CREATE DATABASE IF NOT EXISTS dsw_crud;
USE dsw_crud;

CREATE TABLE IF NOT EXISTS produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  preco DECIMAL(10,2) NOT NULL,
  estoque INT NOT NULL DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos (nome, preco, estoque) VALUES
  ('Caneta Azul', 2.50, 100),
  ('Caderno 96 folhas', 15.90, 50),
  ('Borracha', 1.20, 200);


CREATE TABLE livros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    autor VARCHAR(150) NOT NULL,
    genero VARCHAR(100) NOT NULL,
    numeroPaginas INT NOT NULL,
    anoPublicacao INT NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO livros (
    titulo,
    autor,
    genero,
    numeroPaginas,
    anoPublicacao
) VALUES
(
    'Dom Casmurro',
    'Machado de Assis',
    'Romance',
    256,
    1899
),
(
    'O Pequeno Príncipe',
    'Antoine de Saint-Exupéry',
    'Fábula',
    96,
    1943
),
(
    'Clean Code',
    'Robert C. Martin',
    'Tecnologia',
    464,
    2008
);