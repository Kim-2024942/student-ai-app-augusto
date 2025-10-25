import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: "Helvetica",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 8,
    color: "#222",
  },
  table: {
    display: "table",
    width: "auto",
    borderWidth: 1,
    borderColor: "#999",
    marginTop: 10,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableColHeader: {
    width: "16%",
    borderWidth: 1,
    borderColor: "#999",
    backgroundColor: "#eee",
    textAlign: "center",
    padding: 4,
    fontWeight: "bold",
  },
  tableCol: {
    width: "16%",
    borderWidth: 1,
    borderColor: "#999",
    textAlign: "center",
    padding: 4,
  },
  paragraph: {
    marginVertical: 6,
    lineHeight: 1.4,
  },
});

export default function StudentReportDocument({ aiReport, grades, subjectName }) {
  return (
    <Document>
      <Page style={styles.page}>
        <Text style={styles.title}>AI Analysis Report for {subjectName}</Text>

        {/* AI Analysis */}
        <Text style={styles.sectionTitle}>📈 Summary:</Text>
        <Text style={styles.paragraph}>{aiReport.analysis}</Text>

        {/* Passed and Failed */}
        <Text style={styles.sectionTitle}>✅ Passed Students:</Text>
        <Text style={styles.paragraph}>
          {aiReport.passedStudents?.join(", ") || "None"}
        </Text>

        <Text style={styles.sectionTitle}>❌ Failed Students:</Text>
        <Text style={styles.paragraph}>
          {aiReport.failedStudents?.join(", ") || "None"}
        </Text>

        {/* Grades Table */}
        <Text style={styles.sectionTitle}>🧮 Detailed Grades:</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Student</Text>
            <Text style={styles.tableColHeader}>Prelim</Text>
            <Text style={styles.tableColHeader}>Midterm</Text>
            <Text style={styles.tableColHeader}>Semifinal</Text>
            <Text style={styles.tableColHeader}>Final</Text>
            <Text style={styles.tableColHeader}>Remarks</Text>
          </View>
          {grades.map((g, i) => (
            <View key={i} style={styles.tableRow}>
              <Text style={styles.tableCol}>{g.students?.name}</Text>
              <Text style={styles.tableCol}>{g.prelim}</Text>
              <Text style={styles.tableCol}>{g.midterm}</Text>
              <Text style={styles.tableCol}>{g.semi_final}</Text>
              <Text style={styles.tableCol}>{g.finals}</Text>
              <Text style={styles.tableCol}>{g.remarks}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
