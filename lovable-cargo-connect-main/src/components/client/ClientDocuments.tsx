import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Search, Download, Eye, Filter, File, FileCheck } from "lucide-react";

const ClientDocuments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const documents = [
    { id: "DOC-001", shipmentId: "SHP-2024-001", name: "Bill of Lading", type: "shipping", date: "Jan 15, 2024", size: "245 KB", status: "Available" },
    { id: "DOC-002", shipmentId: "SHP-2024-001", name: "Commercial Invoice", type: "invoice", date: "Jan 15, 2024", size: "128 KB", status: "Available" },
    { id: "DOC-003", shipmentId: "SHP-2024-001", name: "Packing List", type: "shipping", date: "Jan 15, 2024", size: "98 KB", status: "Available" },
    { id: "DOC-004", shipmentId: "SHP-2024-001", name: "Certificate of Origin", type: "customs", date: "Jan 15, 2024", size: "156 KB", status: "Available" },
    { id: "DOC-005", shipmentId: "SHP-2024-002", name: "Bill of Lading", type: "shipping", date: "Jan 14, 2024", size: "238 KB", status: "Available" },
    { id: "DOC-006", shipmentId: "SHP-2024-002", name: "Commercial Invoice", type: "invoice", date: "Jan 14, 2024", size: "142 KB", status: "Pending" },
    { id: "DOC-007", shipmentId: "SHP-2024-004", name: "Delivery Receipt", type: "delivery", date: "Jan 10, 2024", size: "89 KB", status: "Available" },
    { id: "DOC-008", shipmentId: "SHP-2024-004", name: "Customs Declaration", type: "customs", date: "Jan 10, 2024", size: "178 KB", status: "Available" },
  ];

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "shipping": return <FileText className="h-4 w-4 text-blue-500" />;
      case "invoice": return <File className="h-4 w-4 text-emerald-500" />;
      case "customs": return <FileCheck className="h-4 w-4 text-amber-500" />;
      case "delivery": return <FileCheck className="h-4 w-4 text-purple-500" />;
      default: return <FileText className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100";
      case "Pending": return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.shipmentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || doc.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const groupedByShipment = filteredDocuments.reduce((acc, doc) => {
    if (!acc[doc.shipmentId]) {
      acc[doc.shipmentId] = [];
    }
    acc[doc.shipmentId].push(doc);
    return acc;
  }, {} as Record<string, typeof documents>);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Documents</p>
                <p className="text-2xl font-bold">{documents.length}</p>
              </div>
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-emerald-600">{documents.filter(d => d.status === "Available").length}</p>
              </div>
              <FileCheck className="h-8 w-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-amber-600">{documents.filter(d => d.status === "Pending").length}</p>
              </div>
              <File className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Shipments</p>
                <p className="text-2xl font-bold">{Object.keys(groupedByShipment).length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Shipment Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search documents or shipment ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="shipping">Shipping</SelectItem>
                <SelectItem value="invoice">Invoice</SelectItem>
                <SelectItem value="customs">Customs</SelectItem>
                <SelectItem value="delivery">Delivery</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document</TableHead>
                  <TableHead>Shipment ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocuments.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getDocumentIcon(doc.type)}
                        <span className="font-medium">{doc.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{doc.shipmentId}</TableCell>
                    <TableCell className="capitalize">{doc.type}</TableCell>
                    <TableCell>{doc.date}</TableCell>
                    <TableCell>{doc.size}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(doc.status)}>
                        {doc.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          disabled={doc.status === "Pending"}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredDocuments.length} of {documents.length} documents
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientDocuments;
