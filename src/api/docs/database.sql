CREATE TABLE dbo.LG_Usuarios
(
    Id       BIGINT IDENTITY(1,1) NOT NULL,
    Nome            NVARCHAR(150) NOT NULL,
    Email           NVARCHAR(254) NOT NULL,
    SenhaHash       VARCHAR(255) NOT NULL,
    Ativo           BIT NOT NULL
        CONSTRAINT DF_Usuarios_Ativo DEFAULT (1),
    CriadoEm        DATETIME2(0) NOT NULL
        CONSTRAINT DF_Usuarios_CriadoEm DEFAULT (SYSUTCDATETIME()),
    AtualizadoEm    DATETIME2(0) NULL,

    CONSTRAINT PK_Usuarios PRIMARY KEY (Id),
    CONSTRAINT UQ_Usuarios_Email UNIQUE (Email)
);
GO