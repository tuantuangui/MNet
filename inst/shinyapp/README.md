## 1. Overview

**MNet: an R package and Shiny app for integrative analysis of metabolomic and transcriptomic data**

- **Knowledgebase - dbMNet:** <font color="CadetBlue">**dbKEGG**</font> for extended pathway analysis and <font color="CadetBlue">**dbNet**</font> for metabolism-related subnetwork analysis  

- **Algorithm for extended pathway analysis:** Extended pathway enrichment analysis (<font color="CadetBlue">**ePEA**</font>), extended pathway differential abundance analysis (<font color="CadetBlue">**ePDA**</font>), and extended pathway set enrichment analysis (<font color="CadetBlue">**eSEA**</font>) to identify dysregulated metabolic pathways via considering both metabolites and genes  

- **Algorithm for metabolism-related subnetwork analysis:** Maximising the potential of our well-established <font color="CadetBlue">**dnet**</font> algorithm in integrative analysis of metabolomic and transcriptomic data to provide a systems-level understanding of metabolic interconnections

![Figure 1. Overview of the MNet knowledgebase, analysis methods, R package, and Shiny app.](www/image/Figure1.png)

**Figure 1. Overview of MNet.** **(A)** MNet extends dnet from gene-level analysis to joint metabolite- and gene-level analysis. The dbMNet knowledgebase combines dbKEGG for extended pathway analysis and dbNet for metabolism-related subnetwork analysis. **(B)** MNet is deployed as an R package and a Shiny application. The panel shows the R package functions, the Shiny navigation, and example outputs from sNETlyser, ePEAlyser, ePDAlyser, and eSEAlyser.

## 2. Get Started

Get started can be found [here](https://tuantuangui.github.io/MNet/articles/MNet.html)

### 2.1 R Installation

R (http://www.r-project.org) is a language and environment for statistical computing and graphics. We assume R (version 4.0.0 or higher) has been installed in your local machine. The latest version can be installed following instructions below for different platforms (Windows, Mac, and Linux).

- Quick link for Windows: [Download R for Windows](https://cran.r-project.org/bin/windows/base/).

- Quick link for macOS: [Download R for macOS](https://cran.r-project.org/bin/macosx/).

- Below are shell command lines in Terminal (for Linux):

```bash
#Ensure you have the conda:
conda install -c conda-forge r-base
```

### 2.2 MNet Installation

MNet requires R version 4.0.0 or higher. The `dnet`, `supraHex`, and `DMwR2` dependencies are installed from GitHub; other dependencies are resolved from CRAN and Bioconductor.

MNet is available for all operating systems and can be installed via the Github.

```R
install.packages("BiocManager")
BiocManager::install("remotes", ask = FALSE, update = FALSE)
options(repos = BiocManager::repositories())

# supraHex is a dependency of dnet; install GitHub dependencies first.
remotes::install_github("hfang-bristol/supraHex", dependencies = TRUE, upgrade = "never")
remotes::install_github("hfang-bristol/dnet", dependencies = TRUE, upgrade = "never")
remotes::install_github("ltorgo/DMwR2", dependencies = TRUE, upgrade = "never")
remotes::install_github("tuantuangui/MNet", dependencies = TRUE, upgrade = "never")
```

Check the package 'MNet' successfully installed

```R
library(help=MNet)
```

### 2.3 Usage

- Extended pathway analysis can be found [here](https://tuantuangui.github.io/MNet/articles/01-Pathway_analysis.html)

- Metabolism-related subnetwork analysis can be found [here](https://tuantuangui.github.io/MNet/articles/02-Subnetwork_analysis.html)

- Routine analysis can be found [here](https://tuantuangui.github.io/MNet/articles/03-Routine_analysis.html)

## 3. Need help?

If you have any questions about MNet, please don’t hesitate to email me (guituant2009@163.com).

### 3.1 Frequently Asked Questions

1. If installation reports that `dnet`, `supraHex`, or `DMwR2` is unavailable, install the GitHub dependencies in the order shown above, then rerun the MNet installation command. `BiocManager::install()` is for CRAN and Bioconductor packages; use `remotes::install_github()` for these GitHub repositories.
