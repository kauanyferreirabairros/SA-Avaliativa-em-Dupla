CREATE TABLE equipe (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especialidade VARCHAR(100) NOT NULL
);

CREATE TABLE desenvolvedor (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    nivel VARCHAR(20) NOT NULL,
    "equipeId" INTEGER NOT NULL,

    CONSTRAINT fk_equipe
        FOREIGN KEY ("equipeId")
        REFERENCES equipe(id)
        ON DELETE CASCADE
);